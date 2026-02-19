
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6, a7) {
FuzzerInjectionPoint(2);
    a6[1] = a6;
FuzzerInjectionPoint(3);
    const v14 = {

        [a7]: 1066860457,

        [1066860457](a9, a10, a11) {
FuzzerInjectionPoint(6);
        },

        [-1]: "kbb",

    };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5("size", "o");
FuzzerInjectionPoint(11);
class C17 {

}
FuzzerInjectionPoint(13);
C17[-2147483649] = "size";
FuzzerInjectionPoint(14);
const v18 = new C17();
FuzzerInjectionPoint(15);
v18.valueOf = f5;
FuzzerInjectionPoint(16);
const v24 = new Uint16Array(140);
FuzzerInjectionPoint(17);
function f25(a26, a27, a28) {
FuzzerInjectionPoint(18);
    const v29 = a26 ?? a26;
FuzzerInjectionPoint(19);
    -1801n << -1801n;
FuzzerInjectionPoint(20);
    const v31 = -1801n ?? -1801n;
FuzzerInjectionPoint(21);
    for (const v32 in a27) {
FuzzerInjectionPoint(22);
        v32.trimLeft();
FuzzerInjectionPoint(23);
        const v34 = C17[-2147483649];
FuzzerInjectionPoint(24);
        try { v34.search(v32); } catch (e) {}
FuzzerInjectionPoint(25);
        v18.valueOf(8n, v29, a28, v31);
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f25(v24, v24);
FuzzerInjectionPoint(29);
f25(v18, 8n, C17);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f25);
FuzzerInjectionPoint(31);
f25(WeakSet, -2147483649, 8n);