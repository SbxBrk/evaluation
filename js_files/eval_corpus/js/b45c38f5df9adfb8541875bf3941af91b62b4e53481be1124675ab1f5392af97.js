
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        const v5 = [536870912,4];
FuzzerInjectionPoint(5);
        try { v5.reduce(v3); } catch (e) {}
FuzzerInjectionPoint(6);
        for (let [i10, i11] = (() => {
FuzzerInjectionPoint(7);
                0 || v3;
FuzzerInjectionPoint(8);
                return [0, 10];
FuzzerInjectionPoint(9);
            })();

            (() => {
FuzzerInjectionPoint(11);
                i10 % i10;
FuzzerInjectionPoint(12);
                let v13 = i10 / 129;
FuzzerInjectionPoint(13);
                v13--;
FuzzerInjectionPoint(14);
                return i10;
FuzzerInjectionPoint(15);
            })();

            ) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        return f4;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v19 = f4();
FuzzerInjectionPoint(21);
    f4();
FuzzerInjectionPoint(22);
    return v19;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v21 = f0(f0);
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(27);
f0(v21);