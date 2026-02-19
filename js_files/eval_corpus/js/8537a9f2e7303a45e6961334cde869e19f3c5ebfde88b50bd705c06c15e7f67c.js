
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-512227232,9,268435441];
FuzzerInjectionPoint(2);
[-9223372036854775807,-128,9007199254740991,4294967297,941938896,7,255,1073741825];
FuzzerInjectionPoint(3);
const v2 = [5275,-40453,536870887,40338,1385194956];
FuzzerInjectionPoint(4);
[[v2,v2]];
FuzzerInjectionPoint(5);
[v0];
FuzzerInjectionPoint(6);
const v9 = new Uint16Array();
FuzzerInjectionPoint(7);
v9.buffer;
FuzzerInjectionPoint(8);
const v13 = new Float64Array(512);
FuzzerInjectionPoint(9);
const v16 = new Uint16Array(1095);
FuzzerInjectionPoint(10);
v16.set(v13);
FuzzerInjectionPoint(11);
function f22() {
FuzzerInjectionPoint(12);
    for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(13);
        const v24 = -v23;
FuzzerInjectionPoint(14);
        const v27 = Array(122);
FuzzerInjectionPoint(15);
        v27[34] = v24;
FuzzerInjectionPoint(16);
        const v28 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(17);
        const v29 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(18);
        const v30 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(19);
        function f31() {
FuzzerInjectionPoint(20);
            return f31;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        new Date(Date, Date);
FuzzerInjectionPoint(23);
        function f34(a35, a36) {
FuzzerInjectionPoint(24);
            const v37 = { 3: v29, [v27]: v28, ...v30 };
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        f34(v30);
FuzzerInjectionPoint(27);
        v24 % v24;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    return f22;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const t30 = f22();
FuzzerInjectionPoint(32);
t30();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(34);
f22();
FuzzerInjectionPoint(35);