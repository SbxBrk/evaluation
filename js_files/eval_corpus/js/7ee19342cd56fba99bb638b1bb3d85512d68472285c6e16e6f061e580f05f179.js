
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {
FuzzerInjectionPoint(2);
    new Uint32Array(104, 104, 104);
FuzzerInjectionPoint(3);
    const v7 = [-4096,4294967296];
FuzzerInjectionPoint(4);
    const v9 = Uint16Array.constructor;
FuzzerInjectionPoint(5);
    try { new v9(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(6);
    new Uint16Array(v7);
FuzzerInjectionPoint(7);
    let v12 = 549187200;
FuzzerInjectionPoint(8);
    v12--;
FuzzerInjectionPoint(9);
    new BigUint64Array(Float64Array & 104, 104, 104);
FuzzerInjectionPoint(10);
    new Uint8Array();
FuzzerInjectionPoint(11);
    const v20 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(13);
        ([v20,-163530867]).keys();
FuzzerInjectionPoint(14);
        Uint8ClampedArray++;
FuzzerInjectionPoint(15);
        Int16Array.f = BigUint64Array;
FuzzerInjectionPoint(16);
        [-3.0,-Infinity,0.18799975444074957,-1.0,1.5380932269082126e+308,3.0,0.7391707212245339];
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v20;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);