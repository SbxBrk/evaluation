
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
        Uint32Array = v5;
FuzzerInjectionPoint(8);
        try { ("toSorted").match(...Uint32Array); } catch (e) {}
FuzzerInjectionPoint(9);
        new Float32Array(Uint32Array);
FuzzerInjectionPoint(10);
        v6 * v6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f11() {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    let v12 = [];
FuzzerInjectionPoint(15);
    const v13 = [-1.5242698246116163e+308,0.8671181407626342,2.753589619320582,Infinity,2.220446049250313e-16,-1000000000000.0];
FuzzerInjectionPoint(16);
    v12 %= [-3.0,818.3906864084163,-1000000000.0,-1.7976931348623157e+308,Infinity,3.16907388366066e+307,9.450475444817999e+307];
FuzzerInjectionPoint(17);
    const v17 = Math.sin(0);
FuzzerInjectionPoint(18);
    const v19 = [];
FuzzerInjectionPoint(19);
    class C20 {

        [v19] = v19;

        static [v19];

    }
FuzzerInjectionPoint(23);
    v12.__proto__;
FuzzerInjectionPoint(24);
    v13 << 0.0;
FuzzerInjectionPoint(25);
    const v23 = { g: v17 };
FuzzerInjectionPoint(26);
    function f24(a25) {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    Object.defineProperty(F0, 10, { configurable: true, enumerable: true, get: f11, set: f24 });
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f4();
FuzzerInjectionPoint(31);
f4();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(33);
f4();