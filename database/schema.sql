CREATE TABLE Colunas (
    ID INT PRIMARY KEY IDENTITY(1,1),
    Nome VARCHAR(50) NOT NULL
);
GO

INSERT INTO Colunas (Nome) VALUES ('A Fazer'), ('Em Andamento'), ('Feito');
GO

CREATE TABLE Cartoes (
    ID INT PRIMARY KEY IDENTITY(1,1),
    Titulo VARCHAR(100) NOT NULL,
    Descricao TEXT,
    ID_Coluna INT FOREIGN KEY REFERENCES Colunas(ID) 
);
GO