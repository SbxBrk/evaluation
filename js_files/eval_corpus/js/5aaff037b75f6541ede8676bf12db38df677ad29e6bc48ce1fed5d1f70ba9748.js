
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v2.o(v2);
FuzzerInjectionPoint(5);
    } catch(e4) {
FuzzerInjectionPoint(6);
        e4.h = e4;
FuzzerInjectionPoint(7);
        let v5 = 129;
FuzzerInjectionPoint(8);
        const v6 = v5++;
FuzzerInjectionPoint(9);
        const v7 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(10);
        let v8;
FuzzerInjectionPoint(11);
        try { v8 = v7.findLastIndex(a1, e4); } catch (e) {}
FuzzerInjectionPoint(12);
        function f9() {
FuzzerInjectionPoint(13);
            const v10 = [536870912,4];
FuzzerInjectionPoint(14);
            try { v10.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(15);
            try { v10.reduce(v8); } catch (e) {}
FuzzerInjectionPoint(16);
            for (let [i16, i17] = (() => {
FuzzerInjectionPoint(17);
                    let v14 = -536870912;
FuzzerInjectionPoint(18);
                    v14--;
FuzzerInjectionPoint(19);
                    return [0, v14];
FuzzerInjectionPoint(20);
                })();

                (() => {
FuzzerInjectionPoint(22);
                    const v18 = i16 / v5;
FuzzerInjectionPoint(23);
                    v18 + v18;
FuzzerInjectionPoint(24);
                    return i16;
FuzzerInjectionPoint(25);
                })();

                ) {
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            return v6;
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        f9();
FuzzerInjectionPoint(31);
        f9();
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    return f0;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f0(f0(f0));
FuzzerInjectionPoint(36);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(37);
f0();