
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v5 = new Float64Array(64);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    try { Uint32Array(1549, 1549); } catch (e) {}
FuzzerInjectionPoint(6);
    let v13;
FuzzerInjectionPoint(7);
    try { v13 = new Uint16Array(v5); } catch (e) {}
FuzzerInjectionPoint(8);
    v13[7] = v13;
FuzzerInjectionPoint(9);
    const v14 = Float64Array & 104;
FuzzerInjectionPoint(10);
    v14 * v14;
FuzzerInjectionPoint(11);
    const v16 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
    try { v16.keys(); } catch (e) {}
FuzzerInjectionPoint(13);
    v16[0];
FuzzerInjectionPoint(14);
    [v16];
FuzzerInjectionPoint(15);
    [-1.7976931348623157e+308,0.8897436872031719,-5.169828248516673,-2.2250738585072014e-308];
FuzzerInjectionPoint(16);
    [-3.0,-Infinity,0.18799975444074957,-1.0,1.5380932269082126e+308,3.0,0.7391707212245339];
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
f8();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(21);
const v24 = f8();
FuzzerInjectionPoint(22);
v24 ?? v24;
FuzzerInjectionPoint(23);