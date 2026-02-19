
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 65536;
FuzzerInjectionPoint(2);
let v1 = -9007199254740991;
FuzzerInjectionPoint(3);
let v2 = -4096;
FuzzerInjectionPoint(4);
let v3 = 1968;
FuzzerInjectionPoint(5);
({"byteLength":v1,"f":v3,"length":v2,...v0} = v3);
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
        switch (!v5) {

            case v1:
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(17);
f4();