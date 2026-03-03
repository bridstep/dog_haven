-- #############################
-- Create Dogs
-- Date: 02MAR2026
-- Copied from /OR/ Adapted from /OR/ Based on:
-- Source URL: https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- #############################

DELIMITER //

CREATE PROCEDURE dh_CreateDog(
    IN p_name VARCHAR(100),
    IN p_birthDate DATE,
    IN p_adoptionStatus VARCHAR(15),
    IN p_fosterParentID INT
)
BEGIN
    -- Insert the new dog record
    INSERT INTO Dogs (name, birthDate, adoptionStatus, fosterParentID)
    VALUES (p_name, p_birthDate, p_adoptionStatus, p_fosterParentID);
    
    -- Return the ID of the newly created dog for use in the app (e.g., adding breeds)
    SELECT LAST_INSERT_ID() AS newDogID;
END //

DELIMITER ;

-- #############################
-- UPDATE Dogs
-- Date: 02MAR2026
-- Copied from /OR/ Adapted from /OR/ Based on:
-- Source URL: https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- #############################
DROP PROCEDURE IF EXISTS dh_UpdateDogStatus;

DELIMITER //

CREATE PROCEDURE dh_UpdateDogStatus(
    IN p_dogID INT, 
    IN p_fosterParentID INT, 
    IN p_adoptionStatus VARCHAR(15)
)
BEGIN
    UPDATE Dogs 
    SET 
        fosterParentID = p_fosterParentID, 
        adoptionStatus = p_adoptionStatus 
    WHERE dogID = p_dogID; 
END //

DELIMITER ;

-- #############################
-- DELETE Dogs
-- Citation for the following function:
-- Date: 02MAR2026
-- Copied from /OR/ Adapted from /OR/ Based on:
-- Source URL: https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- #############################
DROP PROCEDURE IF EXISTS dh_DeleteDog;

DELIMITER //

CREATE PROCEDURE dh_DeleteDog(IN p_dogID INT)
BEGIN
    DECLARE error_message VARCHAR(255); 

    -- Error handling
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        -- Roll back the transaction on any error
        ROLLBACK;
        -- Propagate the custom error message to the caller
        RESIGNAL;
    END;

    START TRANSACTION;
        -- 1. Delete associations in the intersection table (Many-to-Many)
        -- Even with CASCADE, manual deletion here ensures full control within the transaction.
        DELETE FROM Dog_Breeds WHERE dogID = p_dogID;

        -- 2. Delete entries in the Adoptions table (Many-to-Many history)
        DELETE FROM Adoptions WHERE dogID = p_dogID;

        -- 3. Delete the actual dog record
        DELETE FROM Dogs WHERE dogID = p_dogID;

        -- Check if the dog actually existed
        IF ROW_COUNT() = 0 THEN
            SET error_message = CONCAT('No matching record found in Dogs for dogID: ', p_dogID);
            -- Trigger custom error, invoke EXIT HANDLER
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = error_message;
        END IF;

    COMMIT;
END //

DELIMITER ;

-- #############################
-- RESET Dog Haven Database 
-- #############################

DELIMITER //

DROP PROCEDURE IF EXISTS ResetDogHavenDatabase //

CREATE PROCEDURE ResetDogHavenDatabase()
BEGIN
    -- 1. Preparation
    SET FOREIGN_KEY_CHECKS = 0;
    SET AUTOCOMMIT = 0;

    -- 2. Clean Wipe (Order: Intersection tables first, then children, then parents)
    DROP TABLE IF EXISTS Dog_Breeds;
    DROP TABLE IF EXISTS Adoptions;
    DROP TABLE IF EXISTS Dogs;
    DROP TABLE IF EXISTS Breeds;
    DROP TABLE IF EXISTS Foster_Parents;
    DROP TABLE IF EXISTS Adopters;

    -- 3. Re-create Schema
    CREATE TABLE Adopters (
        adopterID INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        phone VARCHAR(15)
    ) ENGINE=InnoDB;

    CREATE TABLE Foster_Parents (
        fosterParentID INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        phone VARCHAR(15)
    ) ENGINE=InnoDB;

    CREATE TABLE Breeds (
        breedID INT AUTO_INCREMENT PRIMARY KEY,
        breedName VARCHAR(50) NOT NULL UNIQUE,
        description TEXT
    ) ENGINE=InnoDB;

    CREATE TABLE Dogs (
        dogID INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        birthDate DATE NOT NULL,
        adoptionStatus VARCHAR(15) NOT NULL,
        fosterParentID INT,
        CONSTRAINT fk_dogs_fosterparent FOREIGN KEY (fosterParentID) REFERENCES Foster_Parents(fosterParentID) ON UPDATE CASCADE ON DELETE SET NULL
    ) ENGINE=InnoDB;

    CREATE TABLE Adoptions (
        adoptionID INT AUTO_INCREMENT PRIMARY KEY,
        adopterID INT NOT NULL,
        dogID INT NOT NULL,
        adoptionDate DATE NOT NULL,
        returnDate DATE,
        CONSTRAINT fk_adoptions_adopter FOREIGN KEY (adopterID) REFERENCES Adopters(adopterID) ON UPDATE CASCADE ON DELETE CASCADE,
        CONSTRAINT fk_adoptions_dog FOREIGN KEY (dogID) REFERENCES Dogs(dogID) ON UPDATE CASCADE ON DELETE CASCADE
    ) ENGINE=InnoDB;

    CREATE TABLE Dog_Breeds (
        dogID INT NOT NULL,
        breedID INT NOT NULL,
        PRIMARY KEY (dogID, breedID),
        CONSTRAINT fk_dogbreeds_dog FOREIGN KEY (dogID) REFERENCES Dogs(dogID) ON UPDATE CASCADE ON DELETE CASCADE,
        CONSTRAINT fk_dogbreeds_breed FOREIGN KEY (breedID) REFERENCES Breeds(breedID) ON UPDATE CASCADE ON DELETE CASCADE
    ) ENGINE=InnoDB;

    -- 4. Re-insert Sample Data
    INSERT INTO Adopters (name, email, phone) VALUES
    ('Jane Smith', 'jane.smith@email.com', '555-1234'),
    ('Carlos Ruiz', 'carlos@email.com', '555-5678'),
    ('Emily Chen', 'emilyc@email.com', NULL);

    INSERT INTO Foster_Parents (name, email, phone) VALUES
    ('Mike Brown', 'mike.b@email.com', '555-8888'),
    ('Sarah Lee', 'sarah.lee@email.com', '555-7777');

    INSERT INTO Breeds (breedName, description) VALUES
    ('Labrador Retriever', 'Friendly and outgoing'),
    ('Poodle', 'Intelligent and active'),
    ('German Shepherd', 'Loyal and confident');

    INSERT INTO Dogs (name, birthDate, adoptionStatus, fosterParentID) VALUES
    ('Buddy', '2021-05-10', 'Adopted', 1),
    ('Luna', '2022-03-15', 'Available', 2),
    ('Rocky', '2020-11-01', 'Returned', 1);

    INSERT INTO Dog_Breeds (dogID, breedID) VALUES (1, 1), (1, 2), (2, 3), (3, 1);

    INSERT INTO Adoptions (adopterID, dogID, adoptionDate, returnDate) VALUES
    (1, 1, '2024-06-01', NULL),
    (2, 3, '2023-09-10', '2024-01-05'),
    (3, 3, '2024-02-01', NULL);

    -- 5. Finalize
    COMMIT;
    SET FOREIGN_KEY_CHECKS = 1;
END //

DELIMITER ;