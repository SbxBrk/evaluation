
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        Object.defineProperty(v5, -2, { get: Array, set: f2 });
FuzzerInjectionPoint(7);
        [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(8);
        try { ArrayBuffer.apply(1n, v5); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
class C13 {

}
FuzzerInjectionPoint(17);
let v14 = -2.220446049250313e-16;
FuzzerInjectionPoint(18);
v14--;
FuzzerInjectionPoint(19);
function f17(a18, a19) {
FuzzerInjectionPoint(20);
    function f20(a21) {
FuzzerInjectionPoint(21);
        this.console.trace();
FuzzerInjectionPoint(22);
        return a21;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f20("uy");
FuzzerInjectionPoint(25);
    return a18;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
new C13();
FuzzerInjectionPoint(28);
new C13();
FuzzerInjectionPoint(29);
new C13();
FuzzerInjectionPoint(30);
[-4294967295,536870889,268435441,2147483649,11,-9696,-48095,1000];
FuzzerInjectionPoint(31);
[921904817,255,-200508032,8,-47084,12,-5837,-511496279,-4294967296,1633129694];
FuzzerInjectionPoint(32);
[268435441,-4096,268435441,2147483648,268435440,-65537];
FuzzerInjectionPoint(33);
const v32 = [];
FuzzerInjectionPoint(34);
v32[Symbol.split] = f17;
FuzzerInjectionPoint(35);
new Uint8Array(10);
FuzzerInjectionPoint(36);
function f38() {
FuzzerInjectionPoint(37);
    ([4,-61572,9,1957989437,1073741824,128,-2]).pop();
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(40);
const v42 = ("63515").constructor;
FuzzerInjectionPoint(41);
function f45() {
FuzzerInjectionPoint(42);
    Math.atan2(129) | Int32Array;
FuzzerInjectionPoint(43);
    return f45;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f45();
FuzzerInjectionPoint(46);
f45();
FuzzerInjectionPoint(47);
v42.fromCodePoint("63515").split(v32);