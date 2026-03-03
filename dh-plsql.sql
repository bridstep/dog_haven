-- #############################
-- Dog Haven Procedures & Reset
-- Date: 02MAR2026
-- Cleaned for Windows MySQL CLI
-- #############################

-- =============================
-- CREATE DOG
-- =============================
DROP PROCEDURE IF EXISTS dh_CreateDog;

DELIMITER //

CREATE PROCEDURE dh_CreateDog (
    IN p_name VARCHAR(100),
    IN p_fosterParentID INT,
    IN p_adoptionStatus VARCHAR(15),
    IN p_birthDate DATE
)
BEGIN
    INSERT INTO Dogs (name, fosterParentID, adoptionStatus, birthDate)
    VALUES (p_name, p_fosterParentID, p_adoptionStatus, p_birthDate);

    SELECT LAST_INSERT_ID() AS newDogID;
END //

DELIMITER ;

-- =============================
-- UPDATE DOG STATUS
-- =============================
DROP PROCEDURE IF EXISTS dh_UpdateDogStatus;

DELIMITER //

CREATE PROCEDURE dh_UpdateDogStatus (
    IN p_dogID INT,
    IN p_fosterParentID INT,
    IN p_adoptionStatus VARCHAR(15)
)
BEGIN
    UPDATE Dogs
    SET fosterParentID = p_fosterParentID,
        adoptionStatus = p_adoptionStatus
    WHERE dogID = p_dogID;
END //

DELIMITER ;

-- =============================
-- DELETE DOG
-- =============================
DROP PROCEDURE IF EXISTS dh_DeleteDog;

DELIMITER //

CREATE PROCEDURE dh_DeleteDog (IN p_dogID INT)
BEGIN
    DECLARE error_message VARCHAR(255);

    -- Error handling
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;

        -- Delete associated breeds
        DELETE FROM Dog_Breeds WHERE dogID = p_dogID;

        -- Delete adoption history
        DELETE FROM Adoptions WHERE dogID = p_dogID;

        -- Delete dog record
        DELETE FROM Dogs WHERE dogID = p_dogID;

        -- Check if dog existed
        IF ROW_COUNT() = 0 THEN
            SET error_message = CONCAT('No matching record found for dogID: ', p_dogID);
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = error_message;
        END IF;

    COMMIT;
END //

DELIMITER ;

