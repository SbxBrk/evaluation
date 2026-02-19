
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v5 = Symbol.toPrimitive;
FuzzerInjectionPoint(4);
    const v6 = v5.description;
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = v3(v5, f2, v6, Uint8Array, v6); } catch (e) {}
FuzzerInjectionPoint(7);
    const v8 = {};
FuzzerInjectionPoint(8);
    const v9 = {};
FuzzerInjectionPoint(9);
    const v11 = Date.UTC(160, v7);
FuzzerInjectionPoint(10);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(11);
        const v13 = /Aa|bc/mdi;
FuzzerInjectionPoint(12);
        function f14(a15, a16) {
FuzzerInjectionPoint(13);
            return f14;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v17 = [-1000000000.0,1.0,1e-15,1000000000000.0,-0.0,-81.27764816663489,-2.220446049250313e-16,-538337.8488971952];
FuzzerInjectionPoint(16);
        const v18 = [-1000000000000.0];
FuzzerInjectionPoint(17);
        const v19 = [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];
FuzzerInjectionPoint(18);
        const v21 = [1.2415723397903414e+308];
FuzzerInjectionPoint(19);
        for (const v23 of v6) {
FuzzerInjectionPoint(20);
            v9.__proto__;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        Uint8Array[WeakMap] = v21;
FuzzerInjectionPoint(23);
        v7 < v17;
FuzzerInjectionPoint(24);
        Math.atanh(v19);
FuzzerInjectionPoint(25);
        Math.sqrt(v18);
FuzzerInjectionPoint(26);
        160 >= v11;
FuzzerInjectionPoint(27);
        f14 in v8;
FuzzerInjectionPoint(28);
        v13.e = v13;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    return Uint8Array;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f2();
FuzzerInjectionPoint(33);
f2();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(35);
f2();
FuzzerInjectionPoint(36);