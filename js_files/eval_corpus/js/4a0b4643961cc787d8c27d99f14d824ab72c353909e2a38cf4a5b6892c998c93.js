
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    ["268435456"] = "268435456";

}
FuzzerInjectionPoint(4);
C1.toLocaleString().split("268435456");