
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "2Er0A";
FuzzerInjectionPoint(2);
--v1;
FuzzerInjectionPoint(3);
let v3 = 650050801;
FuzzerInjectionPoint(4);
with ("function") {
FuzzerInjectionPoint(5);
    ({"b":Date,"d":v3,"h":v1,} = __proto__);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);