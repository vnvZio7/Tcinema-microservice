-- MySQL dump 10.13  Distrib 8.0.42, for Linux (x86_64)
--
-- Host: localhost    Database: Tcinema
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `SequelizeMeta`
--

DROP TABLE IF EXISTS `SequelizeMeta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `SequelizeMeta` (
  `name` varchar(255) COLLATE utf8mb3_unicode_ci NOT NULL,
  PRIMARY KEY (`name`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `SequelizeMeta`
--

LOCK TABLES `SequelizeMeta` WRITE;
/*!40000 ALTER TABLE `SequelizeMeta` DISABLE KEYS */;
INSERT INTO `SequelizeMeta` VALUES ('20250605155249-create-users-table.js'),('create-cinemas.js'),('create-province.js'),('create-reviews.js'),('create-showtimes.js'),('create-snacks.js'),('create-types.js');
/*!40000 ALTER TABLE `SequelizeMeta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cinemas`
--

DROP TABLE IF EXISTS `cinemas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cinemas` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `type` int NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `address` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `province_id` int NOT NULL,
  `latitude` float NOT NULL,
  `longitude` float NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cinemas`
--

LOCK TABLES `cinemas` WRITE;
/*!40000 ALTER TABLE `cinemas` DISABLE KEYS */;
INSERT INTO `cinemas` VALUES (1,3,'CGV Aeon Mall Bình Dương Canary','Tầng 3, Aeon Mall, Bình Dương',1,10.938,106.717,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(2,5,'Lotte Cinema Bình Dương','Lotte Mart, Thủ Dầu Một, Bình Dương',1,10.98,106.653,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(3,1,'BHD Star Vincom Phạm Ngọc Thạch','Vincom Center, 2 Phạm Ngọc Thạch, Đống Đa, Hà Nội',2,21.011,105.836,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(4,2,'Beta Cineplex Mỹ Đình','Tòa nhà Golden Palace, Hà Nội',2,21.03,105.77,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(5,3,'CGV Vincom Royal City','72 Nguyễn Trãi, Thanh Xuân, Hà Nội',2,21.002,105.815,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(6,2,'Beta Cineplex Hải Phòng','123 Lạch Tray, Hải Phòng',3,20.844,106.688,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(7,4,'Galaxy Hải Phòng','Vincom Plaza Lê Thánh Tông, Hải Phòng',3,20.865,106.691,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(8,4,'Galaxy Nguyễn Du','116 Nguyễn Du, Quận 1, Hồ Chí Minh',4,10.774,106.698,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(9,3,'CGV Crescent Mall','Tầng 5, Crescent Mall, Quận 7, Hồ Chí Minh',4,10.729,106.718,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(10,5,'Lotte Cinema Gò Vấp','Lotte Mart, Quang Trung, Gò Vấp, Hồ Chí Minh',4,10.835,106.664,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(11,3,'CGV Vincom Hạ Long','Vincom Center, Hạ Long, Quảng Ninh',5,20.956,107.076,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(12,5,'Lotte Cinema Hạ Long','Lotte Mart Hạ Long, Quảng Ninh',5,20.974,107.041,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(13,1,'BHD Star Huế','Vincom Plaza Trần Hưng Đạo, Huế',6,16.463,107.59,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(14,5,'Lotte Cinema Huế','50A Hùng Vương, Huế',6,16.466,107.6,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(15,4,'Galaxy Đà Nẵng','Vincom Ngô Quyền, Sơn Trà, Đà Nẵng',7,16.073,108.237,'2025-09-08 18:23:41','2025-09-08 18:23:41'),(16,3,'CGV Vincom Đà Nẵng','Vincom Plaza Ngô Quyền, Đà Nẵng',7,16.079,108.234,'2025-09-08 18:23:41','2025-09-08 18:23:41');
/*!40000 ALTER TABLE `cinemas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `provinces`
--

DROP TABLE IF EXISTS `provinces`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `provinces` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `provinces`
--

LOCK TABLES `provinces` WRITE;
/*!40000 ALTER TABLE `provinces` DISABLE KEYS */;
INSERT INTO `provinces` VALUES (1,'Bình Dương','2025-09-08 18:23:41','2025-09-08 18:23:41'),(2,'Hà Nội','2025-09-08 18:23:41','2025-09-08 18:23:41'),(3,'Hải Phòng','2025-09-08 18:23:41','2025-09-08 18:23:41'),(4,'Hồ Chí Minh','2025-09-08 18:23:41','2025-09-08 18:23:41'),(5,'Quảng Ninh','2025-09-08 18:23:41','2025-09-08 18:23:41'),(6,'Thừa Thiên Huế','2025-09-08 18:23:41','2025-09-08 18:23:41'),(7,'Đà Nẵng','2025-09-08 18:23:41','2025-09-08 18:23:41');
/*!40000 ALTER TABLE `provinces` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `movie_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` int NOT NULL,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `star` int NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `showtimes`
--

DROP TABLE IF EXISTS `showtimes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `showtimes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `movie_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `room_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `show_date` date NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `price` float NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `showtimes`
--

LOCK TABLES `showtimes` WRITE;
/*!40000 ALTER TABLE `showtimes` DISABLE KEYS */;
/*!40000 ALTER TABLE `showtimes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `snacks`
--

DROP TABLE IF EXISTS `snacks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `snacks` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `price` float NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `snacks`
--

LOCK TABLES `snacks` WRITE;
/*!40000 ALTER TABLE `snacks` DISABLE KEYS */;
INSERT INTO `snacks` VALUES (1,'Combo 1 Người',65000,'1 Bắp nhỏ + 1 Nước ngọt nhỏ','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41'),(2,'Combo 2 Người',120000,'1 Bắp lớn + 2 Nước ngọt vừa','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41'),(3,'Combo Gia Đình',220000,'2 Bắp lớn + 4 Nước ngọt lớn','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41'),(4,'Combo Couple',150000,'1 Bắp lớn + 2 Nước ngọt lớn + 1 Snack','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41'),(5,'Combo Big Size',180000,'2 Bắp lớn + 2 Nước ngọt lớn','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41'),(6,'Combo Super Family',300000,'3 Bắp lớn + 5 Nước ngọt lớn + 2 Snack','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41'),(7,'Combo Ăn Vặt',80000,'1 Nachos + 1 Nước ngọt vừa','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41'),(8,'Combo Premium',250000,'2 Bắp caramel + 2 Nước ngọt lớn + 1 Snack đặc biệt','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41'),(9,'Combo Nhóm Bạn',200000,'2 Bắp lớn + 4 Nước ngọt vừa + 1 Pizza mini','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7Yw66sQtgA_CektiC5RSlIW9YvaO15gN0Q&s','2025-09-08 18:23:41','2025-09-08 18:23:41');
/*!40000 ALTER TABLE `snacks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `types`
--

DROP TABLE IF EXISTS `types`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `types` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `types`
--

LOCK TABLES `types` WRITE;
/*!40000 ALTER TABLE `types` DISABLE KEYS */;
INSERT INTO `types` VALUES (1,'BHD Star','2025-09-08 18:23:41','2025-09-08 18:23:41'),(2,'Beta','2025-09-08 18:23:41','2025-09-08 18:23:41'),(3,'CGV','2025-09-08 18:23:41','2025-09-08 18:23:41'),(4,'Galaxy','2025-09-08 18:23:41','2025-09-08 18:23:41'),(5,'Lotte','2025-09-08 18:23:41','2025-09-08 18:23:41');
/*!40000 ALTER TABLE `types` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `fullname` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci ,
  `type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('USER','ADMIN') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'USER',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Admin User','admin@gmail.com','$2b$10$XK5w4yYn33Lav/AzoMw6Ge9Aqb9jR/1AzovFOpG5i.P0WbW2efLjW','local','ADMIN','2025-09-08 18:23:41','2025-09-08 18:23:41'),(2,'Normal User','user@gmail.com','$2b$10$XK5w4yYn33Lav/AzoMw6Ge9Aqb9jR/1AzovFOpG5i.P0WbW2efLjW','local','USER','2025-09-08 18:23:41','2025-09-08 18:23:41');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-09-22  5:22:36
