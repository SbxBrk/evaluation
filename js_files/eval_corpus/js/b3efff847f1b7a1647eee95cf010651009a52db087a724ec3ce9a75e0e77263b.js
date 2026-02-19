
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-4096,-4294967296,0,-2045458725,536870888,4294967297];
FuzzerInjectionPoint(2);
[7,1622097617,-2147483649,3];
FuzzerInjectionPoint(3);
[-1000000000000.0,-5.023921028569944e+307,3.5436495106496917];
FuzzerInjectionPoint(4);
[];
FuzzerInjectionPoint(5);
const v7 = new BigUint64Array();
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    const v9 = v7.length;
FuzzerInjectionPoint(8);
    v9 >> v9;
FuzzerInjectionPoint(9);
    const v14 = new SharedArrayBuffer(v9, { maxByteLength: 1064247757 });
FuzzerInjectionPoint(10);
    const v16 = new Int32Array(v14);
FuzzerInjectionPoint(11);
    const v17 = { ...v16 };
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8.caller = f8;
FuzzerInjectionPoint(14);
class C20 extends Uint16Array {

}
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
const v23 = {};
FuzzerInjectionPoint(18);
const v25 = f8();
FuzzerInjectionPoint(19);
v25 ?? v25;
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(21);
f8();