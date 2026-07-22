package com.leadpilot.ai;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.leadpilot.ai.dto.GeminiResponseDTO;
import com.leadpilot.ai.service.GeminiService;

import java.lang.reflect.Method;

public class SerializationTest {
    public static void main(String[] args) throws Exception {
        com.leadpilot.ai.dto.LeadDTO lead = new com.leadpilot.ai.dto.LeadDTO();
        lead.setIndustry("Test");
        lead.setCity("Test");

        Method m = GeminiService.class.getDeclaredMethod("getFallbackMockData", com.leadpilot.ai.dto.LeadDTO.class);
        m.setAccessible(true);
        GeminiService service = new GeminiService(null, null, null, null);
        GeminiResponseDTO dto = (GeminiResponseDTO) m.invoke(service, lead);

        ObjectMapper mapper = new ObjectMapper();
        String json = mapper.writeValueAsString(dto);
        System.out.println("Blueprint exists in JSON: " + json.contains("clientWinningBlueprint"));
    }
}
