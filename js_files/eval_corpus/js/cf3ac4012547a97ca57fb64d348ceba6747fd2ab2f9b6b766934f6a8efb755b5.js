
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { BigInt64Array.from(); } catch (e) {}
FuzzerInjectionPoint(2);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f11() {
FuzzerInjectionPoint(6);
    F4();
FuzzerInjectionPoint(7);
    return f11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C13 {

    valueOf(a15, a16) {
FuzzerInjectionPoint(11);
        [this,this,a15];
FuzzerInjectionPoint(12);
        -4;
FuzzerInjectionPoint(13);
    }

    #a;

}
FuzzerInjectionPoint(16);
[-65536,-11,268435441,-4096,-43458,-2137705493,748788327,524306086,1550375078];
FuzzerInjectionPoint(17);
const v21 = [128];
FuzzerInjectionPoint(18);
[-10,256,16,679527054,-2,487309114,2147483647,-1842316986];
FuzzerInjectionPoint(19);
function f23() {
FuzzerInjectionPoint(20);
    const v26 = { __proto__: 268435440 };
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
[f23,f23];
FuzzerInjectionPoint(23);
new Int16Array(435);
FuzzerInjectionPoint(24);
[];
FuzzerInjectionPoint(25);
new Uint16Array();
FuzzerInjectionPoint(26);
new BigInt64Array();
FuzzerInjectionPoint(27);
new Uint8ClampedArray();
FuzzerInjectionPoint(28);
class C42 {

}
FuzzerInjectionPoint(30);
Math.floor();
FuzzerInjectionPoint(31);
Math.expm1();
FuzzerInjectionPoint(32);
Math.log10();
FuzzerInjectionPoint(33);
function F48() {
FuzzerInjectionPoint(34);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
    this.e = this;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
[4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(38);
for (let v52 = 0; v52 < 5; v52++) {
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v53 = new F48();
FuzzerInjectionPoint(41);
function F54(a56) {
FuzzerInjectionPoint(42);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(43);
    this.g = a56;
FuzzerInjectionPoint(44);
    this.g = this;
FuzzerInjectionPoint(45);
    a56[65536] = Uint16Array;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
class C58 {

}
FuzzerInjectionPoint(49);
new C58();
FuzzerInjectionPoint(50);
new Uint16Array(549);
FuzzerInjectionPoint(51);
new F54(F54);
FuzzerInjectionPoint(52);
class C68 {

    static get f() {
FuzzerInjectionPoint(54);
    }

    [3567];

}
FuzzerInjectionPoint(57);
C68[9223372036854775807n] = Set;
FuzzerInjectionPoint(58);
new Int32Array();
FuzzerInjectionPoint(59);
function f77() {
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
class C80 {

}
FuzzerInjectionPoint(63);
[Float32Array,Float32Array];
FuzzerInjectionPoint(64);
new Float64Array();
FuzzerInjectionPoint(65);
new BigUint64Array();
FuzzerInjectionPoint(66);
class C89 {

}
FuzzerInjectionPoint(68);
C89.n = gc;
FuzzerInjectionPoint(69);
C89.n();
FuzzerInjectionPoint(70);
function f91(a92) {
FuzzerInjectionPoint(71);
    const v93 = { 4: a92, __proto__: v53 };
FuzzerInjectionPoint(72);
    -v21;
FuzzerInjectionPoint(73);
    v93[65536] = v93;
FuzzerInjectionPoint(74);
    return v93;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
%OptimizeFunctionOnNextCall(f91);