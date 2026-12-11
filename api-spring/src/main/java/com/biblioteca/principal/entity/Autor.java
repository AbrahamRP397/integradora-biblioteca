package com.biblioteca.principal.entity;
import jakarta.persistence.*;
@Entity @Table(name="autores")
public class Autor {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, length=150) private String nombre;
  @Column(length=500) private String biografia;
  protected Autor() {}
  public Autor(String nombre, String biografia) { this.nombre=nombre; this.biografia=biografia; }
  public Long getId(){return id;} public String getNombre(){return nombre;} public String getBiografia(){return biografia;}
  public void setNombre(String v){nombre=v;} public void setBiografia(String v){biografia=v;}
}
