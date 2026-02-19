
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-256n << -256n;
FuzzerInjectionPoint(2);
const v10 = { maxByteLength: 536870887 };
FuzzerInjectionPoint(3);
new Uint8ClampedArray();
FuzzerInjectionPoint(4);
Uint8Array.h = Uint8Array;
FuzzerInjectionPoint(5);
new Uint8Array();
FuzzerInjectionPoint(6);
new Uint8Array();
FuzzerInjectionPoint(7);
new Float64Array();
FuzzerInjectionPoint(8);
const v21 = /abc?/musg;
FuzzerInjectionPoint(9);
const v22 = /W/dsgi;
FuzzerInjectionPoint(10);
const v23 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(11);
v23.b = v23;
FuzzerInjectionPoint(12);
v23.slice = v23;
FuzzerInjectionPoint(13);
function f24(a25, a26) {
FuzzerInjectionPoint(14);
    a25.flags;
FuzzerInjectionPoint(15);
    a25.flags;
FuzzerInjectionPoint(16);
    a25.dotAll = a25;
FuzzerInjectionPoint(17);
    ({ 105: a25, ...v22, __proto__: v22 })[105];
FuzzerInjectionPoint(18);
    function F31(a33, a34, a35) {
FuzzerInjectionPoint(19);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
        this.c = this;
FuzzerInjectionPoint(21);
        a35 ?? a35;
FuzzerInjectionPoint(22);
        a34 && a34;
FuzzerInjectionPoint(23);
        this.f = a33;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    new F31();
FuzzerInjectionPoint(26);
    v21.c = v21;
FuzzerInjectionPoint(27);
    v21.f;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
class C40 {

    #b;

}
FuzzerInjectionPoint(32);
new C40();
FuzzerInjectionPoint(33);
new C40();
FuzzerInjectionPoint(34);
new C40();
FuzzerInjectionPoint(35);
Object.defineProperty(f24, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(36);
const v44 = f24(v22, v22);
FuzzerInjectionPoint(37);
v44 ?? v44;
FuzzerInjectionPoint(38);
const v46 = v21.__proto__;
FuzzerInjectionPoint(39);
f24(v46, f24);
FuzzerInjectionPoint(40);
f24(v46, f24);
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(42);
f24(v23, v21);
FuzzerInjectionPoint(43);
let v50 = "string";
FuzzerInjectionPoint(44);
v50--;