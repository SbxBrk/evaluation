
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Int8Array(512);
FuzzerInjectionPoint(2);
const v8 = new Uint32Array(1);
FuzzerInjectionPoint(3);
new Uint8ClampedArray(1);
FuzzerInjectionPoint(4);
function f12(a13, a14) {
FuzzerInjectionPoint(5);
    function f16(a17, a18, a19) {
FuzzerInjectionPoint(6);
        function f21() {
FuzzerInjectionPoint(7);
            for (let i23 = 15, i24 = 0;

                (() => {
FuzzerInjectionPoint(9);
                    const v25 = i24 ?? i24;
FuzzerInjectionPoint(10);
                    i23 !== i23;
FuzzerInjectionPoint(11);
                    return v25;
FuzzerInjectionPoint(12);
                })();

                ) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return f21;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v31 = f21();
FuzzerInjectionPoint(18);
        const v32 = {};
FuzzerInjectionPoint(19);
        `bigint${v32}-2${v32}x4Mx${-47216}Osvx`;
FuzzerInjectionPoint(20);
        return v31;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f16(a14, f16, f16);
FuzzerInjectionPoint(23);
    return f16();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
try {
FuzzerInjectionPoint(26);
    v8.indexOf(2058050235);
FuzzerInjectionPoint(27);
} catch(e37) {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f12(f12, v8);
FuzzerInjectionPoint(30);
%PrepareFunctionForOptimization(f12);
FuzzerInjectionPoint(31);
f12(f12, v8);
FuzzerInjectionPoint(32);
f12(f12, v8);
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(34);
f12(f12, v8);
FuzzerInjectionPoint(35);
const v42 = f12(Int8Array, Uint32Array, v5);
FuzzerInjectionPoint(36);
f12(v42, v42, v5, f12, f12);
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(38);
f12();