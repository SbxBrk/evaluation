
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = -1024;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = new F4();
FuzzerInjectionPoint(6);
const v8 = new F4();
FuzzerInjectionPoint(7);
v8.constructor = Array;
FuzzerInjectionPoint(8);
const v9 = [0.679041317187774,-853844.685202511,0.3128148896200086,-7.744861363870103e+305,-1000.0,0.0,1000.0];
FuzzerInjectionPoint(9);
v9.a = 1024;
FuzzerInjectionPoint(10);
function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(11);
    a12.a = -4294967296;
FuzzerInjectionPoint(12);
    a15.constructor;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f11(v8, F4, 1000n, v8);
FuzzerInjectionPoint(15);
const v20 = new Uint32Array(3127);
FuzzerInjectionPoint(16);
new BigInt64Array();
FuzzerInjectionPoint(17);
function f23() {
FuzzerInjectionPoint(18);
    return v20;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
let v24 = undefined;
FuzzerInjectionPoint(21);
v20.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(22);
const v26 = f23();
FuzzerInjectionPoint(23);
let v27 = f23();
FuzzerInjectionPoint(24);
[v24,v27,...BigInt64Array] = v26;
FuzzerInjectionPoint(25);
[65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(26);
const v29 = %WasmArray();
FuzzerInjectionPoint(27);
f11(v8, v9, 1000n, v7);
FuzzerInjectionPoint(28);