
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /xyz{1,32}/mdv;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    a2.caller;
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 25; v6++) {
FuzzerInjectionPoint(5);
        v0["p" + v6] = v6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Symbol.toPrimitive.description;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v13.find(f1);
FuzzerInjectionPoint(11);