
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        d: 10,

        146: 10,

        a: 25171,

        b: 25171,

        set h(a5) {
FuzzerInjectionPoint(8);
            const v6 = %WasmArray();
FuzzerInjectionPoint(9);
            function f7() {
FuzzerInjectionPoint(10);
                return v6;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v8;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
new Uint8Array(3034);
FuzzerInjectionPoint(20);
new Int32Array(1023);
FuzzerInjectionPoint(21);
new Uint8ClampedArray(2);
FuzzerInjectionPoint(22);
const v21 = [-5329,41842,-4096,257,-9007199254740990,-23378,-29248];
FuzzerInjectionPoint(23);
function f22(a23) {
FuzzerInjectionPoint(24);
    [9007199254740992,2103158854,6,9,8,512,-8,7];
FuzzerInjectionPoint(25);
    for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(26);
        let [,v26,v27,v28] = v21;
FuzzerInjectionPoint(27);
        a23[8] &= v26;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f22(f22);
FuzzerInjectionPoint(31);
f22(v21);
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(33);
f22(f22);