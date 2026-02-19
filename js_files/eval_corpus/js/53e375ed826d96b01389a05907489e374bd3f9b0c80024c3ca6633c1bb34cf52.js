
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v5 = Uint16Array - a4;
FuzzerInjectionPoint(5);
    const v7 = C0[83.05891337575599];
FuzzerInjectionPoint(6);
    v7 ?? v7;
FuzzerInjectionPoint(7);
    const v9 = {};
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        v9.o(v5, v9, 83.05891337575599);
FuzzerInjectionPoint(10);
    } catch(e11) {
FuzzerInjectionPoint(11);
        const v14 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(12);
        let v15;
FuzzerInjectionPoint(13);
        try { v15 = v14.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(14);
        const v16 = v15 ?? v15;
FuzzerInjectionPoint(15);
        function f17() {
FuzzerInjectionPoint(16);
            const v18 = [536870912,4];
FuzzerInjectionPoint(17);
            try { v18.reduce(v15, 8); } catch (e) {}
FuzzerInjectionPoint(18);
            for (let [i23, i24] = (() => {
FuzzerInjectionPoint(19);
                    0 || v16;
FuzzerInjectionPoint(20);
                    return [0, 10];
FuzzerInjectionPoint(21);
                })();

                i23 / 129, i23;

                ) {
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            return f17;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f17();
FuzzerInjectionPoint(28);
        f17();
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    const v32 = v5 - v5;
FuzzerInjectionPoint(31);
    const v41 = {

        3: a4,

        o(a34, a35) {
FuzzerInjectionPoint(34);
            return f3;
FuzzerInjectionPoint(35);
        },

        ["bigint"](a37, a38, a39, a40) {
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    return v32;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f3(f3);
FuzzerInjectionPoint(42);
f3();
FuzzerInjectionPoint(43);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(44);
f3();