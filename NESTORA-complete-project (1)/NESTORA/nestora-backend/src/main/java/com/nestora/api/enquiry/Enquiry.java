package com.nestora.api.enquiry;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.Instant;

@Entity @Table(name="enquiries")
public class Enquiry {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @NotNull private Long propertyId;
    @NotBlank private String propertyTitle;
    @NotBlank private String name;
    @Email @NotBlank private String email;
    @NotBlank private String phone;
    @Column(length=2000) private String message;
    private Instant createdAt=Instant.now();
    public Long getId(){return id;} public void setId(Long v){id=v;}
    public Long getPropertyId(){return propertyId;} public void setPropertyId(Long v){propertyId=v;}
    public String getPropertyTitle(){return propertyTitle;} public void setPropertyTitle(String v){propertyTitle=v;}
    public String getName(){return name;} public void setName(String v){name=v;}
    public String getEmail(){return email;} public void setEmail(String v){email=v;}
    public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
    public String getMessage(){return message;} public void setMessage(String v){message=v;}
    public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant v){createdAt=v;}
}
