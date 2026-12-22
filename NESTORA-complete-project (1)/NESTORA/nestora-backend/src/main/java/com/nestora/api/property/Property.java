package com.nestora.api.property;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "properties")
public class Property {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @NotBlank private String title;
    @NotBlank private String city;
    @NotBlank private String propertyType;
    @NotNull @Positive private BigDecimal price;
    @PositiveOrZero private int bedrooms;
    @PositiveOrZero private int bathrooms;
    @Positive private double areaSqft;
    @Column(length = 3000) private String description;
    private String imageUrl;
    private String panoramaUrl;
    private String sellerEmail;
    private boolean verified;
    private Instant createdAt = Instant.now();
    public Long getId(){return id;} public void setId(Long v){id=v;}
    public String getTitle(){return title;} public void setTitle(String v){title=v;}
    public String getCity(){return city;} public void setCity(String v){city=v;}
    public String getPropertyType(){return propertyType;} public void setPropertyType(String v){propertyType=v;}
    public BigDecimal getPrice(){return price;} public void setPrice(BigDecimal v){price=v;}
    public int getBedrooms(){return bedrooms;} public void setBedrooms(int v){bedrooms=v;}
    public int getBathrooms(){return bathrooms;} public void setBathrooms(int v){bathrooms=v;}
    public double getAreaSqft(){return areaSqft;} public void setAreaSqft(double v){areaSqft=v;}
    public String getDescription(){return description;} public void setDescription(String v){description=v;}
    public String getImageUrl(){return imageUrl;} public void setImageUrl(String v){imageUrl=v;}
    public String getPanoramaUrl(){return panoramaUrl;} public void setPanoramaUrl(String v){panoramaUrl=v;}
    public String getSellerEmail(){return sellerEmail;} public void setSellerEmail(String v){sellerEmail=v;}
    public boolean isVerified(){return verified;} public void setVerified(boolean v){verified=v;}
    public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant v){createdAt=v;}
}
