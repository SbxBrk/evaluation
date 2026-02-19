
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-6.046587989172579e+306,3.0,-4.0,0.9961434840590258];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.d = a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new Float64Array(v0, v0, v0);
FuzzerInjectionPoint(7);
const v8 = new F1(v0, v7);
FuzzerInjectionPoint(8);
v8.a = v7;
FuzzerInjectionPoint(9);
d8.serializer.serialize(v8);
FuzzerInjectionPoint(10);