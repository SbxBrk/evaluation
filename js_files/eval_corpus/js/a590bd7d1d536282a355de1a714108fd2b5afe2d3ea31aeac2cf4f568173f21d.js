
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    ("63515").constructor.fromCodePoint("63515").padStart("63515").toLowerCase(gc(), Uint8ClampedArray);
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1.toString = f2;
FuzzerInjectionPoint(7);
v1[643] = v1;
FuzzerInjectionPoint(8);