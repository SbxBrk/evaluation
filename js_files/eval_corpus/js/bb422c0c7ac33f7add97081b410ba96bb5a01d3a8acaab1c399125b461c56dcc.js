
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
[225475.11680262,-1.50145293888221e+308,0.0,-1.0,-909993.4397013041,947919.4513790805,-3.0];
FuzzerInjectionPoint(4);
[-43944,-723018673,1024,-9007199254740991,9,2147483648,128,1073741825,-65049];
FuzzerInjectionPoint(5);
[-1794988998,1073741823,127,8,9223372036854775807,64,-1073741824];
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    const v6 = new ArrayBuffer();
FuzzerInjectionPoint(8);
    const v8 = new DataView(v6);
FuzzerInjectionPoint(9);
    try { v8.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(10);
    let v10;
FuzzerInjectionPoint(11);
    try { v10 = v8.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(12);
    v10 ?? v10;
FuzzerInjectionPoint(13);
    eval();
FuzzerInjectionPoint(14);
    return f4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const t15 = f4();
FuzzerInjectionPoint(17);
t15();
FuzzerInjectionPoint(18);
const v16 = {};
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(20);
f4();