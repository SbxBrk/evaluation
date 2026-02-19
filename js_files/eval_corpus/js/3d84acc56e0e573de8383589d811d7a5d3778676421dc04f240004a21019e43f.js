
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = 13;
FuzzerInjectionPoint(4);
    const t3 = {};
FuzzerInjectionPoint(5);
    t3.e = F0;
FuzzerInjectionPoint(6);
    const v4 = {};
FuzzerInjectionPoint(7);
    v4.e = F0;
FuzzerInjectionPoint(8);
    v4.a = this;
FuzzerInjectionPoint(9);
    const v5 = {};
FuzzerInjectionPoint(10);
    v5.e = F0;
FuzzerInjectionPoint(11);
    v5.a = this;
FuzzerInjectionPoint(12);
    v5.d = this;
FuzzerInjectionPoint(13);
    const v6 = {};
FuzzerInjectionPoint(14);
    v6.e = F0;
FuzzerInjectionPoint(15);
    v6.a = this;
FuzzerInjectionPoint(16);
    v6.c = F0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v7 = new F0();
FuzzerInjectionPoint(19);
let v8 = new F0();
FuzzerInjectionPoint(20);
const v9 = new F0();
FuzzerInjectionPoint(21);
function f10() {
FuzzerInjectionPoint(22);
    v9.toString = f10;
FuzzerInjectionPoint(23);
    v9.a = BigInt64Array;
FuzzerInjectionPoint(24);
    v8 = v9;
FuzzerInjectionPoint(25);
    const v13 = delete v8[129];
FuzzerInjectionPoint(26);
    try { v9.toString(v13, v13, v7, v13); } catch (e) {}
FuzzerInjectionPoint(27);
    new BigInt64Array(127);
FuzzerInjectionPoint(28);
    new Int32Array(1940);
FuzzerInjectionPoint(29);
    new Float32Array(9);
FuzzerInjectionPoint(30);
    return v8;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
function f22() {
FuzzerInjectionPoint(33);
    return v7;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
[1024,2147483649,-65537,-1073741824,4294967296,-9007199254740991,4,61245,-10];
FuzzerInjectionPoint(36);
constructor().performance.measureMemory();
FuzzerInjectionPoint(37);