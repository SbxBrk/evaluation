
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[[z-\d]?]/giy;
FuzzerInjectionPoint(2);
const v1 = /\x60/usiy;
FuzzerInjectionPoint(3);
const v2 = /fs1/viy;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f3(v0, v1);
FuzzerInjectionPoint(7);
const v7 = f3(v6, v0);
FuzzerInjectionPoint(8);
const v8 = f3(v7, v0);
FuzzerInjectionPoint(9);
function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
    const v14 = {};
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f9(v6, v7, v6, v1);
FuzzerInjectionPoint(13);
const v18 = [f9,[v0,v1,f3,v7,f3,f9(v8, v8, v7, v1),v15],v6,v2];
FuzzerInjectionPoint(14);
function f19(a20, a21, a22) {
FuzzerInjectionPoint(15);
    function f24() {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v27 = { maxByteLength: 257 };
FuzzerInjectionPoint(18);
    const v29 = new ArrayBuffer(257, v27);
FuzzerInjectionPoint(19);
    const v30 = new Uint8Array(v29, a21, v27, f24);
FuzzerInjectionPoint(20);
    try { v30.entries(); } catch (e) {}
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f19();
FuzzerInjectionPoint(23);
f19();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(25);
f19(v18);
FuzzerInjectionPoint(26);