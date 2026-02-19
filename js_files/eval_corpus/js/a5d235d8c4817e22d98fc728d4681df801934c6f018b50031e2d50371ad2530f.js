
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static valueOf(a2, a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    try { BigInt64Array.from(); } catch (e) {}
FuzzerInjectionPoint(7);
    typeof 257;
FuzzerInjectionPoint(8);
    for (const v11 in Uint16Array) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    class C12 {

    }
FuzzerInjectionPoint(12);
    const v13 = %WasmArray();
FuzzerInjectionPoint(13);
    Reflect.getPrototypeOf(v13);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Int32Array >> -9007199254740991;
FuzzerInjectionPoint(16);
class C24 {

    static d;

    static 8 = 5322n;

}
FuzzerInjectionPoint(20);
class C25 extends C24 {

    [286530.9046060629] = 268435456n;

}
FuzzerInjectionPoint(23);
new C25();
FuzzerInjectionPoint(24);
new C25();
FuzzerInjectionPoint(25);
Float64Array.length;
FuzzerInjectionPoint(26);
new BigInt64Array();
FuzzerInjectionPoint(27);
const v33 = [9.755888885286828e+307,-925.2141345143987,945.4397517199668,-783277.0365393525,-0.0,1000.0,0.9012331989348492,0.7429921202441485,0.6380389292313801];
FuzzerInjectionPoint(28);
v33[7] = v33;
FuzzerInjectionPoint(29);
function f35() {
FuzzerInjectionPoint(30);
    const v36 = [536870912,4];
FuzzerInjectionPoint(31);
    v36[7] = v36;
FuzzerInjectionPoint(32);
    0 >>> 0;
FuzzerInjectionPoint(33);
    for (let v40 = 0; v40 < 5; v40++) {
FuzzerInjectionPoint(34);
        v40 + v40;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    v36 ?? v36;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(39);
f35();
FuzzerInjectionPoint(40);
f6();
FuzzerInjectionPoint(41);
f6();
FuzzerInjectionPoint(42);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(43);
f6();