
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    valueOf(a1) {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
            try { ("toSorted").match(...v3); } catch (e) {}
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return "toSorted";
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v5.valueOf();
FuzzerInjectionPoint(10);
new Int8Array(1347059901);
FuzzerInjectionPoint(11);
try { Uint8Array(); } catch (e) {}