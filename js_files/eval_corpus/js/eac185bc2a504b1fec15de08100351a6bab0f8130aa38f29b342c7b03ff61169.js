
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    a3 >>> a3;
FuzzerInjectionPoint(3);
    let v6;
FuzzerInjectionPoint(4);
    try { v6 = a3.constructor(a3, a4, 127); } catch (e) {}
FuzzerInjectionPoint(5);
    v6 >>> v6;
FuzzerInjectionPoint(6);
    class C8 {

    }
FuzzerInjectionPoint(8);
    C8[-4294967295] = a3;
FuzzerInjectionPoint(9);
    C8[-4294967295] = a3;
FuzzerInjectionPoint(10);
    C8[-4294967295] = -4294967295;
FuzzerInjectionPoint(11);
    class C9 {

    }
FuzzerInjectionPoint(13);
    const v11 = new BigInt64Array(127);
FuzzerInjectionPoint(14);
    v11[49];
FuzzerInjectionPoint(15);
    new Float32Array();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v17 = new Uint8Array(255);
FuzzerInjectionPoint(18);
v17.find(f2);