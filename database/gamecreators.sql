-- MySQL dump 10.13  Distrib 9.7.4, for Linux (x86_64)
--
-- Host: localhost    Database: gamecreators_db
-- ------------------------------------------------------
-- Server version	9.7.4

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
-- Table structure for table `Brands`
--

DROP TABLE IF EXISTS `Brands`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Brands` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Brands`
--

LOCK TABLES `Brands` WRITE;
/*!40000 ALTER TABLE `Brands` DISABLE KEYS */;
INSERT INTO `Brands` VALUES (1,'Nintendo','2026-12-18 13:49:29','2026-12-18 13:49:29'),(2,'Sega','2026-12-18 13:49:29','2026-12-18 13:49:29'),(3,'Sony','2026-12-18 13:49:29','2026-12-18 13:49:29');
/*!40000 ALTER TABLE `Brands` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Categories`
--

DROP TABLE IF EXISTS `Categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Categories`
--

LOCK TABLES `Categories` WRITE;
/*!40000 ALTER TABLE `Categories` DISABLE KEYS */;
INSERT INTO `Categories` VALUES (1,'Retro konsoller','2026-12-18 13:49:29','2026-12-18 13:49:29'),(2,'Retro spil','2026-12-18 13:49:29','2026-12-18 13:49:29'),(3,'Tilbehør','2026-12-18 13:49:29','2026-12-18 13:49:29');
/*!40000 ALTER TABLE `Categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Colors`
--

DROP TABLE IF EXISTS `Colors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Colors` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Colors`
--

LOCK TABLES `Colors` WRITE;
/*!40000 ALTER TABLE `Colors` DISABLE KEYS */;
INSERT INTO `Colors` VALUES (1,'Grå','2026-12-18 13:49:29','2026-12-18 13:49:29'),(2,'Gul','2026-12-18 13:49:29','2026-12-18 13:49:29'),(3,'Transparent lilla','2026-12-18 13:49:29','2026-12-18 13:49:29'),(4,'Sort','2026-12-18 13:49:29','2026-12-18 13:49:29'),(5,'Hvid','2026-12-18 13:49:29','2026-12-18 13:49:29');
/*!40000 ALTER TABLE `Colors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Conditions`
--

DROP TABLE IF EXISTS `Conditions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Conditions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Conditions`
--

LOCK TABLES `Conditions` WRITE;
/*!40000 ALTER TABLE `Conditions` DISABLE KEYS */;
INSERT INTO `Conditions` VALUES (1,'Ny – Aldrig brugt, original stand.','2026-12-18 13:49:29','2026-12-18 13:49:30'),(2,'Som ny – Brugt meget lidt, ingen synlige tegn på brug.','2026-12-18 13:49:29','2026-12-18 13:49:30'),(3,'Meget god – Lettere brugt, minimale brugsspor.','2026-12-18 13:49:29','2026-12-18 13:49:30'),(4,'God – Almindelige brugsspor, men i god funktionel stand.','2026-12-18 13:49:29','2026-12-18 13:49:30'),(5,'Acceptabel – Tydelige brugsspor eller kosmetisk slid.','2026-12-18 13:49:30','2026-12-18 13:49:30'),(6,'Slidt – Markant slid, ridser eller andre synlige skader.','2026-12-18 13:49:30','2026-12-18 13:49:30'),(7,'Defekt – Fungerer ikke korrekt eller har fejl.','2026-12-18 13:49:30','2026-12-18 13:49:30');
/*!40000 ALTER TABLE `Conditions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Images`
--

DROP TABLE IF EXISTS `Images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `imagePath` varchar(255) NOT NULL,
  `productId` int DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `productId` (`productId`),
  CONSTRAINT `images_ibfk_1` FOREIGN KEY (`productId`) REFERENCES `Products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Images`
--

LOCK TABLES `Images` WRITE;
/*!40000 ALTER TABLE `Images` DISABLE KEYS */;
INSERT INTO `Images` VALUES (1,'/images/products/product_1.webp',1,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(2,'/images/products/product_2.webp',2,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(3,'/images/products/product_3.webp',3,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(4,'/images/products/product_4.webp',4,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(5,'/images/products/product_5.webp',5,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(6,'/images/products/product_6.webp',6,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(7,'/images/products/product_7.webp',7,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(8,'/images/products/product_8_1.webp',8,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(9,'/images/products/product_8_2.webp',8,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(10,'/images/products/product_8_3.webp',8,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(11,'/images/products/product_8_4.webp',8,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(12,'/images/products/product_8_5.webp',8,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(13,'/images/products/product_9.webp',9,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(14,'/images/products/product_10.webp',10,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(15,'/images/products/product_11.webp',11,'2026-12-18 13:49:30','2026-12-18 13:49:30'),(16,'/images/products/product_12.webp',12,'2026-12-18 13:49:30','2026-12-18 13:49:30');
/*!40000 ALTER TABLE `Images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `OrderLines`
--

DROP TABLE IF EXISTS `OrderLines`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `OrderLines` (
  `id` int NOT NULL AUTO_INCREMENT,
  `quantity` int NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `orderId` int NOT NULL,
  `productId` int NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `orderId` (`orderId`),
  KEY `productId` (`productId`),
  CONSTRAINT `orderlines_ibfk_1` FOREIGN KEY (`orderId`) REFERENCES `Orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `orderlines_ibfk_2` FOREIGN KEY (`productId`) REFERENCES `Products` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `OrderLines`
--

LOCK TABLES `OrderLines` WRITE;
/*!40000 ALTER TABLE `OrderLines` DISABLE KEYS */;
/*!40000 ALTER TABLE `OrderLines` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Orders`
--

DROP TABLE IF EXISTS `Orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `timeOfPurchase` datetime NOT NULL,
  `invoiceNumber` int DEFAULT NULL,
  `userId` int NOT NULL,
  `statusId` int NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `invoiceNumber` (`invoiceNumber`),
  KEY `userId` (`userId`),
  KEY `statusId` (`statusId`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `Users` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`statusId`) REFERENCES `Statuses` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Orders`
--

LOCK TABLES `Orders` WRITE;
/*!40000 ALTER TABLE `Orders` DISABLE KEYS */;
/*!40000 ALTER TABLE `Orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Products`
--

DROP TABLE IF EXISTS `Products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `sku` varchar(255) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `description` varchar(255) NOT NULL,
  `brandId` int NOT NULL,
  `categoryId` int NOT NULL,
  `colorId` int DEFAULT NULL,
  `conditionId` int DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `sku` (`sku`),
  KEY `brandId` (`brandId`),
  KEY `categoryId` (`categoryId`),
  KEY `colorId` (`colorId`),
  KEY `conditionId` (`conditionId`),
  CONSTRAINT `products_ibfk_1` FOREIGN KEY (`brandId`) REFERENCES `Brands` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `products_ibfk_2` FOREIGN KEY (`categoryId`) REFERENCES `Categories` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `products_ibfk_3` FOREIGN KEY (`colorId`) REFERENCES `Colors` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `products_ibfk_4` FOREIGN KEY (`conditionId`) REFERENCES `Conditions` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Products`
--

LOCK TABLES `Products` WRITE;
/*!40000 ALTER TABLE `Products` DISABLE KEYS */;
INSERT INTO `Products` VALUES (1,'Super Nintendo Entertainment System','CON-SNES-001',1299.95,'16-bit konsol fra 1990, testet og rengjort. Leveres med strømforsyning, AV-kabel og én controller.',1,1,1,2,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(2,'Nintendo Entertainment System','CON-NES-001',899.95,'8-bit konsol fra 1987, testet og rengjort. Leveres med strømforsyning, AV-kabel og én controller.',1,1,1,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(3,'Nintendo 64','CON-N64-001',1099.95,'64-bit konsol fra 1996, testet og rengjort. Leveres med strømforsyning, AV-kabel og én controller.',1,1,1,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(4,'Nintendo 64','CON-N64-002',1199.95,'64-bit konsol fra 1996, testet og rengjort. Leveres med strømforsyning, AV-kabel og én controller.',1,1,2,2,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(5,'Game Boy Color','CON-GBC-001',549.95,'Håndholdt konsol fra 1998, testet og rengjort. Skærm uden ridser. Batterier medfølger ikke.',1,1,3,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(6,'Sega Mega Drive','CON-MD-001',999.95,'16-bit konsol fra 1988, testet og rengjort. Leveres med strømforsyning, AV-kabel og to controllere.',2,1,4,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(7,'Sega Dreamcast','CON-DC-001',1199.95,'128-bit konsol fra 1999, testet og rengjort. Leveres med strømforsyning, AV-kabel og én controller.',2,1,5,2,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(8,'Sony PlayStation','CON-PS1-001',799.95,'32-bit konsol fra 1994, testet og rengjort. Leveres med strømforsyning, AV-kabel og én controller.',3,1,1,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(9,'Sony PlayStation 2','CON-PS2-001',699.95,'Konsol fra 2000, testet og rengjort. Leveres med strømforsyning, AV-kabel og én controller.',3,1,4,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(10,'Super Mario World','GAM-SNES-001',349.95,'Klassisk platformspil til SNES. PAL, kun modul. Testet og fungerer perfekt.',1,2,NULL,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(11,'AV-kabel til SNES/N64/GameCube','ACC-AV-001',129.95,'Original-kompatibelt AV-kabel med composite-stik (gul/hvid/rød), 1,8 m. Passer til SNES, N64 og GameCube.',1,3,NULL,1,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(12,'Sonic the Hedgehog','GAM-MD-TEST-001',249.95,'Testprodukt uden lagerstatus. Bruges til at teste visningen af produkter uden Stock.',2,2,NULL,3,'2026-12-18 13:49:29','2026-12-18 13:49:29');
/*!40000 ALTER TABLE `Products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Roles`
--

DROP TABLE IF EXISTS `Roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Roles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Roles`
--

LOCK TABLES `Roles` WRITE;
/*!40000 ALTER TABLE `Roles` DISABLE KEYS */;
INSERT INTO `Roles` VALUES (1,'Admin','2026-12-18 13:49:29','2026-12-18 13:49:29'),(2,'User','2026-12-18 13:49:29','2026-12-18 13:49:29'),(3,'Guest','2026-12-18 13:49:30','2026-12-18 13:49:30');
/*!40000 ALTER TABLE `Roles` ENABLE KEYS */;
UNLOCK TABLES;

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
INSERT INTO `SequelizeMeta` VALUES ('20261111093600-create-status.js'),('20261112104719-create-brand.js'),('20261112112052-create-category.js'),('20261113101857-create-role.js'),('20261114101807-create-user.js'),('20261115103030-create-order.js'),('20261125090903-create-color.js'),('20261125091551-create-condition.js'),('20261125092222-create-product.js'),('20261125092837-create-stock.js'),('20261125093000-create-order-line.js'),('20261125095647-create-stock-movement.js'),('20261127091837-create-image.js'),('20261216110000-add-status-to-orders.js');
/*!40000 ALTER TABLE `SequelizeMeta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Statuses`
--

DROP TABLE IF EXISTS `Statuses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Statuses` (
  `id` int NOT NULL AUTO_INCREMENT,
  `statusType` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Statuses`
--

LOCK TABLES `Statuses` WRITE;
/*!40000 ALTER TABLE `Statuses` DISABLE KEYS */;
INSERT INTO `Statuses` VALUES (1,'pending','2026-12-18 13:48:27','2026-12-18 13:48:27'),(2,'paid','2026-12-18 13:48:27','2026-12-18 13:48:27'),(3,'shipped','2026-12-18 13:48:27','2026-12-18 13:48:27'),(4,'cancelled','2026-12-18 13:48:27','2026-12-18 13:48:27');
/*!40000 ALTER TABLE `Statuses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `StockMovements`
--

DROP TABLE IF EXISTS `StockMovements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `StockMovements` (
  `id` int NOT NULL AUTO_INCREMENT,
  `change` int NOT NULL,
  `stockId` int NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `stockId` (`stockId`),
  CONSTRAINT `stockmovements_ibfk_1` FOREIGN KEY (`stockId`) REFERENCES `Stocks` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `StockMovements`
--

LOCK TABLES `StockMovements` WRITE;
/*!40000 ALTER TABLE `StockMovements` DISABLE KEYS */;
INSERT INTO `StockMovements` VALUES (1,5,1,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(2,-2,1,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(3,4,2,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(4,3,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(5,-1,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(6,2,4,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(7,-1,4,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(8,3,5,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(9,4,6,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(10,-2,6,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(11,2,7,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(12,6,8,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(13,-1,8,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(14,6,9,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(15,5,10,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(16,-1,10,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(17,25,11,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(18,-5,11,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(19,3,12,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(20,-3,12,'2026-12-18 13:49:29','2026-12-18 13:49:29');
/*!40000 ALTER TABLE `StockMovements` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Stocks`
--

DROP TABLE IF EXISTS `Stocks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Stocks` (
  `id` int NOT NULL AUTO_INCREMENT,
  `quantity` int NOT NULL DEFAULT '0',
  `productId` int DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `productId` (`productId`),
  CONSTRAINT `stocks_ibfk_1` FOREIGN KEY (`productId`) REFERENCES `Products` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Stocks`
--

LOCK TABLES `Stocks` WRITE;
/*!40000 ALTER TABLE `Stocks` DISABLE KEYS */;
INSERT INTO `Stocks` VALUES (1,3,1,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(2,4,2,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(3,2,3,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(4,1,4,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(5,3,5,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(6,2,6,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(7,2,7,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(8,5,8,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(9,6,9,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(10,4,10,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(11,20,11,'2026-12-18 13:49:29','2026-12-18 13:49:29'),(12,0,12,'2026-12-18 13:49:29','2026-12-18 13:49:29');
/*!40000 ALTER TABLE `Stocks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Users`
--

DROP TABLE IF EXISTS `Users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `firstName` varchar(255) NOT NULL,
  `lastName` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `hashedPassword` varchar(255) DEFAULT NULL,
  `phone` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `postalCode` int NOT NULL,
  `roleId` int NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `roleId` (`roleId`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`roleId`) REFERENCES `Roles` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Users`
--

LOCK TABLES `Users` WRITE;
/*!40000 ALTER TABLE `Users` DISABLE KEYS */;
INSERT INTO `Users` VALUES (1,'Anna','Admin','admin@test.dk','$2b$12$.p08a1K3rr24uCv4gi9bBOEggMu.MMLVrlk1NNbbyYLf6c8GPC4Ny','12345678','Nørregade 1',1165,1,'2026-12-18 13:49:29','2026-12-18 15:04:17'),(2,'Mads','Hansen','mads@test.dk','$2b$12$T0Hb8e1icBsuulnc9NWzr.K7ps0eN1TOZOozf0aSiecZZmONmSyF.','23456789','Vestergade 12',8000,2,'2026-12-18 13:49:29','2026-12-18 15:04:17'),(3,'Sofie','Jensen','sofie@test.dk','$2b$12$T0Hb8e1icBsuulnc9NWzr.K7ps0eN1TOZOozf0aSiecZZmONmSyF.','34567890','Algade 5',5000,2,'2026-12-18 13:49:29','2026-12-18 15:04:17'),(4,'Jonas','Nielsen','jonas@test.dk','$2b$12$T0Hb8e1icBsuulnc9NWzr.K7ps0eN1TOZOozf0aSiecZZmONmSyF.','45678901','Strandvejen 20',9000,2,'2026-12-18 13:49:29','2026-12-18 15:04:17'),(5,'Emma','Pedersen','emma@test.dk','$2b$12$T0Hb8e1icBsuulnc9NWzr.K7ps0eN1TOZOozf0aSiecZZmONmSyF.','56789012','Havnegade 8',6700,2,'2026-12-18 13:49:29','2026-12-18 15:04:17'),(6,'New','Admin','new-admin@test.dk','$2b$12$.p08a1K3rr24uCv4gi9bBOEggMu.MMLVrlk1NNbbyYLf6c8GPC4Ny','12345678','Admin Address',1165,1,'2026-12-18 13:49:30','2026-12-18 15:04:17');
/*!40000 ALTER TABLE `Users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-18 15:04:22
