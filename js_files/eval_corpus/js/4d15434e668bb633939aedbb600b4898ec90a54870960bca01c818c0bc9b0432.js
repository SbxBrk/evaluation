
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -2147483649;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f1 {

}
FuzzerInjectionPoint(6);
const v5 = ("toPrimitive").__proto__;
FuzzerInjectionPoint(7);
const v6 = v5.fontcolor(-2147483649, "toPrimitive", f1, v5);
FuzzerInjectionPoint(8);
const v11 = {

    get f() {
FuzzerInjectionPoint(10);
        return this;
FuzzerInjectionPoint(11);
    },

    __proto__: C2,

};
FuzzerInjectionPoint(14);
v11[4147777986] = v11;
FuzzerInjectionPoint(15);
const v12 = %WasmStruct();
FuzzerInjectionPoint(16);
const v17 = new SharedArrayBuffer(862, { maxByteLength: 862 });
FuzzerInjectionPoint(17);
try { new DataView(v6, 862, v6); } catch (e) {}
FuzzerInjectionPoint(18);
const v20 = new DataView(v17);
FuzzerInjectionPoint(19);
v20.getUint8();
FuzzerInjectionPoint(20);
class C23 {

    #m(a25) {
FuzzerInjectionPoint(22);
    }

    [2.220446049250313e-16];

}
FuzzerInjectionPoint(25);
const v26 = new C23();
FuzzerInjectionPoint(26);
v26[536870888] = v26;
FuzzerInjectionPoint(27);
v26.prototype = v26;
FuzzerInjectionPoint(28);
const v27 = { ...v26 };