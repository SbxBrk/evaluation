
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    b = 5.0;

    16 = -1000000000000.0;

}
FuzzerInjectionPoint(5);
const v3 = new C2();
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    return f4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
JSON.parse(JSON.stringify({ 1289516400: v3 }), f4);