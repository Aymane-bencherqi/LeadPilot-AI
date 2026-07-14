package com.leadpilot.ai.service;

import com.leadpilot.ai.dto.LeadDTO;
import java.util.List;

public interface LeadProvider {
    List<LeadDTO> searchLeads(String product, String industry, String location);
}
