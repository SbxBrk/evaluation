
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        Math.abs(f1);
FuzzerInjectionPoint(4);
        return Math;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        const v8 = [9007199254740990,36726,-612707635,1073741824];
FuzzerInjectionPoint(8);
        const v9 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(9);
        function f10() {
FuzzerInjectionPoint(10);
            const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
            for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(12);
                const v13 = v11[v12];
FuzzerInjectionPoint(13);
                const v14 = v13 * v13;
FuzzerInjectionPoint(14);
                const v15 = [v14,v14,v14];
FuzzerInjectionPoint(15);
                function f16(a17) {
FuzzerInjectionPoint(16);
                    const v20 = {

                        valueOf(a19) {
FuzzerInjectionPoint(18);
                            v15[this] = a17;
FuzzerInjectionPoint(19);
                            return this;
FuzzerInjectionPoint(20);
                        },

                    };
FuzzerInjectionPoint(22);
                    return f1;
FuzzerInjectionPoint(23);
                }
FuzzerInjectionPoint(24);
                const v21 = %WasmArray();
FuzzerInjectionPoint(25);
                delete v8[v9];
FuzzerInjectionPoint(26);
                Error = v21;
FuzzerInjectionPoint(27);
                v14 + v14;
FuzzerInjectionPoint(28);
                function F25(a27, a28) {
FuzzerInjectionPoint(29);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
                }
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
            return f0;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        const v30 = new Float64Array(v9, v7, v7);
FuzzerInjectionPoint(35);
        const v34 = 536870889n + 536870889n;
FuzzerInjectionPoint(36);
        function F35(a37, a38, a39) {
FuzzerInjectionPoint(37);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(38);
            a39(Uint32Array, v34, 257, a39, v30);
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        f10();
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    return f1;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f0();
FuzzerInjectionPoint(45);
f0();
FuzzerInjectionPoint(46);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(47);
f0();