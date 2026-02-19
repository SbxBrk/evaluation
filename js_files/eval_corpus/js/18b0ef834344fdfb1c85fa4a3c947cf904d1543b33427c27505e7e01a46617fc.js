
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = [0.6911605895594839,-5.0,NaN,-3.0,0.36308711641604885];
FuzzerInjectionPoint(4);
    v3[53] = "source";
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        delete v3[v4];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(10);
4096 % v0;
FuzzerInjectionPoint(11);