
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-14,11900,8,-1325101428,-58245,8,-1537482958,-8,14253,-15];
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        [...a5] ^ 1000.0;
FuzzerInjectionPoint(5);
        try { new a8(Infinity, a6, a5, a8); } catch (e) {}
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3(v2, 1000.0, Infinity, C3);