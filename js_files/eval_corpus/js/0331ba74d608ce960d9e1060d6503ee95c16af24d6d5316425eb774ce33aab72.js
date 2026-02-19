
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.220446049250313e-16,631088.7085186995];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8, a9) {
FuzzerInjectionPoint(6);
    return [-9065,1000,16,256,12,-4294967296,9962,1073741823,-28038,4294967297];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2.toString = f7;
FuzzerInjectionPoint(9);
const v13 = Array(15);
FuzzerInjectionPoint(10);
v13[95] = 15;
FuzzerInjectionPoint(11);
v13[110] = f2;
FuzzerInjectionPoint(12);
const v14 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(13);
const v16 = ({ __proto__: v13, ...v14 }).toLocaleString();
FuzzerInjectionPoint(14);
const v17 = Array(122);
FuzzerInjectionPoint(15);
v17[76] = v14;
FuzzerInjectionPoint(16);
v17[39] = v16;
FuzzerInjectionPoint(17);
v17[73] = v17;
FuzzerInjectionPoint(18);
const v18 = { __proto__: v17 };
FuzzerInjectionPoint(19);
v18[98] = v1;
FuzzerInjectionPoint(20);
v18.toLocaleString().includes(v17);
FuzzerInjectionPoint(21);