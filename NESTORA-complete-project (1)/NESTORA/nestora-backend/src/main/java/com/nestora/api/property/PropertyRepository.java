package com.nestora.api.property;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface PropertyRepository extends JpaRepository<Property, Long> {
    List<Property> findByCityContainingIgnoreCaseAndPropertyTypeContainingIgnoreCase(String city, String propertyType);
}
