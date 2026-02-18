package com.TabTask.model;

import javax.persistence.*;

@Entity
@Table(name = "prefix")
public class Prefix {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String prefix;
    private String gender;
    private String prefOf;

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getPrefix() { return prefix; }
    public void setPrefix(String prefix) { this.prefix = prefix; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getPrefOf() { return prefOf; }
    public void setPrefOf(String prefOf) { this.prefOf = prefOf; }
}
