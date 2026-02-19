
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0,941.6234865361325,-1000000000000.0,873223.0957410207,3.0];
FuzzerInjectionPoint(2);
let v3 = Uint8Array[3034];
FuzzerInjectionPoint(3);
v3 = 10;
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    for (const v6 of v0) {
FuzzerInjectionPoint(6);
        const v7 = [,v6];
FuzzerInjectionPoint(7);
        v7[1] = v3;
FuzzerInjectionPoint(8);
        v7 >>> v7[1];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(15);
v10();
FuzzerInjectionPoint(16);