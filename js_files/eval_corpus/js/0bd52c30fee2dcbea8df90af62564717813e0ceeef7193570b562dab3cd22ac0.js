
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-(-60419n);
FuzzerInjectionPoint(2);
%VerifyType(1000.0);
FuzzerInjectionPoint(3);
/a{}/dsg;
FuzzerInjectionPoint(4);
/[a\S]/mvsgiy;
FuzzerInjectionPoint(5);
let v12 = -9223372036854775807n;
FuzzerInjectionPoint(6);
v12++;
FuzzerInjectionPoint(7);
-65536 | -65536;
FuzzerInjectionPoint(8);
let v17 = -65536;
FuzzerInjectionPoint(9);
v17++;
FuzzerInjectionPoint(10);
const v21 = [-313.7930927466995];
FuzzerInjectionPoint(11);
Symbol();
FuzzerInjectionPoint(12);
const v24 = [0.6627466877326775,-1e-15,-3.0,-4.0,990778.8198447705,6.895232256261579,-4.0,369952.37358111027,2.220446049250313e-16,-6.308203353678432];
FuzzerInjectionPoint(13);
function f25() {
FuzzerInjectionPoint(14);
    return 10793;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f25.setTime = v21;
FuzzerInjectionPoint(17);
class C26 extends f25 {

}
FuzzerInjectionPoint(19);
new C26();
FuzzerInjectionPoint(20);
function f28() {
FuzzerInjectionPoint(21);
    Int32Array();
FuzzerInjectionPoint(22);
    BigInt64Array();
FuzzerInjectionPoint(23);
    return 1000000000000.0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
C26.constructor = f28;
FuzzerInjectionPoint(26);
C26.constructor;
FuzzerInjectionPoint(27);
new Float32Array();
FuzzerInjectionPoint(28);
const v40 = new BigUint64Array();
FuzzerInjectionPoint(29);
function f41() {
FuzzerInjectionPoint(30);
    function f42(a43, a44, a45) {
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    Symbol.valueOf = f42;
FuzzerInjectionPoint(33);
    Symbol.toPrimitive;
FuzzerInjectionPoint(34);
    const v48 = v40.length;
FuzzerInjectionPoint(35);
    let {...v49} = v40;
FuzzerInjectionPoint(36);
    Object.defineProperty(v49, 58, { value: v48 });
FuzzerInjectionPoint(37);
    v49[58] = v48;
FuzzerInjectionPoint(38);
    v21[Symbol] = v21;
FuzzerInjectionPoint(39);
    f42[0] = f42;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f41(v24);
FuzzerInjectionPoint(42);
f41();
FuzzerInjectionPoint(43);
%OptimizeMaglevOnNextCall(f41);
FuzzerInjectionPoint(44);
f41();