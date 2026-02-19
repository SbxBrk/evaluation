
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = v0 ^ v0;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    let v4 = this;
FuzzerInjectionPoint(5);
    function f5(a6) {
FuzzerInjectionPoint(6);
        return f5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v4.onmessage = f5;
FuzzerInjectionPoint(9);
    ({"onmessage":f5,...v4} = v4);
FuzzerInjectionPoint(10);
    return f2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2.call(v1);
FuzzerInjectionPoint(13);