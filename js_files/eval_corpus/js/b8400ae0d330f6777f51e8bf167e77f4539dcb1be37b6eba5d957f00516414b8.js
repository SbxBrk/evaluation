
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-65537,-1073741824,-2147483647,2,-7];
FuzzerInjectionPoint(2);
try { v3.concat(v3); } catch (e) {}
FuzzerInjectionPoint(3);
[8,16,4294967297];
FuzzerInjectionPoint(4);
const v6 = [-1108,-1732464235,-128];
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
536870889 % 536870889;
FuzzerInjectionPoint(9);
function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(10);
    try { a13.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(11);
    -a14;
FuzzerInjectionPoint(12);
    const v24 = {

        c: f7,

        set d(a20) {
FuzzerInjectionPoint(15);
            a16++;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
function f25() {
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
function f26() {
FuzzerInjectionPoint(22);
    const v29 = ([-2147483649,341926594,5]).flat()[1];
FuzzerInjectionPoint(23);
    v29 >>> v29;
FuzzerInjectionPoint(24);
    return f25;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f26();
FuzzerInjectionPoint(27);
f26();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(29);
f26();