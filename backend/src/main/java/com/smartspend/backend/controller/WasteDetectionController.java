package com.smartspend.backend.controller;

import com.smartspend.backend.dto.WasteAlertResponse;
import com.smartspend.backend.service.WasteDetectionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/waste")
@CrossOrigin(origins = "*")
public class WasteDetectionController {

    private final WasteDetectionService wasteDetectionService;

    public WasteDetectionController(WasteDetectionService wasteDetectionService) {
        this.wasteDetectionService = wasteDetectionService;
    }

    @GetMapping("/alerts/{userId}")
    public List<WasteAlertResponse> getWasteAlerts(@PathVariable Long userId) {
        return wasteDetectionService.getWasteAlerts(userId);
    }
}
