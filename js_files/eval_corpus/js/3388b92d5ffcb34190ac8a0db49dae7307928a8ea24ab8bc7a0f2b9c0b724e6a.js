
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
/(mva{1,2}?gq[\cA]?)/mvsiy;
FuzzerInjectionPoint(3);
const v2 = /a[bc]dja[bc]dfoo(?!bar)baz+/ugiy;
FuzzerInjectionPoint(4);
const v3 = /ux[\cz]f\x0f/vg;
FuzzerInjectionPoint(5);
Object.defineProperty(v0, 131, { configurable: true, value: v2 });
FuzzerInjectionPoint(6);
for (let v5 = 0; v5 < 32; v5++) {
FuzzerInjectionPoint(7);
    v3["p" + v5] = v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new Set();
FuzzerInjectionPoint(10);
new BigInt64Array(1024);
FuzzerInjectionPoint(11);
new Int8Array(160);
FuzzerInjectionPoint(12);
new Uint8Array(1024);
FuzzerInjectionPoint(13);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(14);
    function f19(a20, a21, a22) {
FuzzerInjectionPoint(15);
        const v24 = new Int8Array();
FuzzerInjectionPoint(16);
        function f25() {
FuzzerInjectionPoint(17);
            const v26 = v24.length;
FuzzerInjectionPoint(18);
            Float64Array[v26] += v26;
FuzzerInjectionPoint(19);
            return v26;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f25();
FuzzerInjectionPoint(22);
        f25();
FuzzerInjectionPoint(23);
        return Int8Array;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f19(Float64Array, f19, Float64Array);
FuzzerInjectionPoint(26);
    f19();
FuzzerInjectionPoint(27);
    %OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(28);
    f19();
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
0 < 9;
FuzzerInjectionPoint(31);