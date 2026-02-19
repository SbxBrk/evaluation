
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
function F3() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v5 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(5);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(6);
    this.f = -65536;
FuzzerInjectionPoint(7);
    const v12 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(8);
    const v14 = new Int32Array(v12);
FuzzerInjectionPoint(9);
    v14[61];
FuzzerInjectionPoint(10);
    v1[0] = 934;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f16(a17, a18) {
FuzzerInjectionPoint(13);
    function f19() {
FuzzerInjectionPoint(14);
        try { new BigInt64Array(...BigInt64Array, ..."e"); } catch (e) {}
FuzzerInjectionPoint(15);
        return f19;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f19();
FuzzerInjectionPoint(18);
    f19();
FuzzerInjectionPoint(19);
    v1["toLocaleString"]();
FuzzerInjectionPoint(20);
    for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(21);
        new F3();
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f29() {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f29();
FuzzerInjectionPoint(26);
    return f16;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f16();
FuzzerInjectionPoint(29);
f16();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(31);
f16();
FuzzerInjectionPoint(32);