
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-(-9007199254740991n);
FuzzerInjectionPoint(2);
const v3 = [-5.821274729682296e+307,-1000000000.0,-1000.0,-1000000.0,2.220446049250313e-16,-Infinity,1e-15,288.14106161941186,-6.754939118987451];
FuzzerInjectionPoint(3);
v3[1] = v3;
FuzzerInjectionPoint(4);
const v5 = new Date();
FuzzerInjectionPoint(5);
v5.setFullYear();
FuzzerInjectionPoint(6);
[-812.9303638267849,1.0,7.989092935093957e+307,0.29260865394460944,-50220.48381270631,3.0,608077.8737280802,158.20450778304985,1.7976931348623157e+308,412.5018681611525];
FuzzerInjectionPoint(7);
const v10 = [1.7976931348623157e+308,9.488988684526294,5.537810966329244e+307,368844.90314120543,-731588.0178214503,-2.2250738585072014e-308,1000000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(8);
v10[6] = v10;
FuzzerInjectionPoint(9);
Symbol.for();
FuzzerInjectionPoint(10);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(11);
const v23 = [];
FuzzerInjectionPoint(12);
let v24;
FuzzerInjectionPoint(13);
try { v24 = v23.concat(); } catch (e) {}
FuzzerInjectionPoint(14);
try { v24.keys(); } catch (e) {}
FuzzerInjectionPoint(15);
!v24.includes();
FuzzerInjectionPoint(16);
[];
FuzzerInjectionPoint(17);
function f32(a33, a34, a35, a36) {
FuzzerInjectionPoint(18);
    return a36;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f32(2455);
FuzzerInjectionPoint(21);
function f38() {
FuzzerInjectionPoint(22);
    let v39 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(23);
    for (let v40 = 0; v40 < 5; v40++) {
FuzzerInjectionPoint(24);
        v40 | v40;
FuzzerInjectionPoint(25);
        v40++;
FuzzerInjectionPoint(26);
        v40 & v40;
FuzzerInjectionPoint(27);
        v39--;
FuzzerInjectionPoint(28);
        const v45 = v39 != v39;
FuzzerInjectionPoint(29);
        v45 || v45;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    function f50(a51, a52, a53) {
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    undefined ?? undefined;
FuzzerInjectionPoint(34);
    return f38;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v55 = f38();
FuzzerInjectionPoint(37);
v55.caller = v55;
FuzzerInjectionPoint(38);
f38();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(40);
function f57() {
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
Object.defineProperty(f38, "constructor", { enumerable: true, get: f57 });
FuzzerInjectionPoint(43);
f38();
FuzzerInjectionPoint(44);