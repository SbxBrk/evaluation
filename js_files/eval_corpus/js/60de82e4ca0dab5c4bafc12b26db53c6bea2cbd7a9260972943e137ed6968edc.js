
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v5 = Uint16Array - a4;
FuzzerInjectionPoint(3);
    const v7 = (83.05891337575599)[83.05891337575599];
FuzzerInjectionPoint(4);
    v7 ?? v7;
FuzzerInjectionPoint(5);
    const v9 = v7 ?? v7;
FuzzerInjectionPoint(6);
    v9 ?? v9;
FuzzerInjectionPoint(7);
    const v11 = {};
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        v11.o(v5, v11, 83.05891337575599);
FuzzerInjectionPoint(10);
    } catch(e13) {
FuzzerInjectionPoint(11);
        let v15 = 129;
FuzzerInjectionPoint(12);
        v15++;
FuzzerInjectionPoint(13);
        const v17 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(14);
        try { v17.find(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(15);
        let v19;
FuzzerInjectionPoint(16);
        try { v19 = v17.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(17);
        v19 ?? v19;
FuzzerInjectionPoint(18);
        const v21 = v19 ?? v19;
FuzzerInjectionPoint(19);
        v21 ?? v21;
FuzzerInjectionPoint(20);
        function f23() {
FuzzerInjectionPoint(21);
            const v24 = [536870912,4];
FuzzerInjectionPoint(22);
            try { v24.reduce(v19, 8); } catch (e) {}
FuzzerInjectionPoint(23);
            for (let [i31, i32] = (() => {
FuzzerInjectionPoint(24);
                    const v27 = 0 || v21;
FuzzerInjectionPoint(25);
                    v27 ?? v27;
FuzzerInjectionPoint(26);
                    let v29 = -536870912;
FuzzerInjectionPoint(27);
                    v29--;
FuzzerInjectionPoint(28);
                    return [0, v29];
FuzzerInjectionPoint(29);
                })();

                i31 >>> i31, i32 >>> i32, i31 / v15, i31;

                ) {
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            return v5;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        Number.isNaN(f23());
FuzzerInjectionPoint(36);
        f23();
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    v5 - v5;
FuzzerInjectionPoint(39);
    const v53 = {

        3: a4,

        setUint16(a46, a47) {
FuzzerInjectionPoint(42);
            return "bigint";
FuzzerInjectionPoint(43);
        },

        ["bigint"](a49, a50, a51, a52) {
FuzzerInjectionPoint(45);
        },

    };
FuzzerInjectionPoint(47);
    v53[3];
FuzzerInjectionPoint(48);
    return v5;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f3(f3);
FuzzerInjectionPoint(51);
const v56 = f3(Uint16Array);
FuzzerInjectionPoint(52);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(53);
f3(v56);