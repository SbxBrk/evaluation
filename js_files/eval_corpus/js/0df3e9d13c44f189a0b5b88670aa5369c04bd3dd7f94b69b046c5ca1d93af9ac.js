
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    const v4 = C0[83.05891337575599];
FuzzerInjectionPoint(5);
    const v5 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(6);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(7);
            0 || v5;
FuzzerInjectionPoint(8);
            return [0, v4];
FuzzerInjectionPoint(9);
        })();

        i8;

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();