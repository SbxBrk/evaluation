
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try { ("bind").toLocaleLowerCase(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v6 = {

        ["-2057276655"](a5) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v10 = f0()[4];
FuzzerInjectionPoint(12);
2.2250738585072014e-308 % 2.2250738585072014e-308;
FuzzerInjectionPoint(13);
Int8Array.name;
FuzzerInjectionPoint(14);
const v16 = new Int8Array(1728);
FuzzerInjectionPoint(15);
try { v16.fill(v16); } catch (e) {}
FuzzerInjectionPoint(16);
3 ^ 3;
FuzzerInjectionPoint(17);
new Int16Array(3);
FuzzerInjectionPoint(18);
new Float32Array(2);
FuzzerInjectionPoint(19);
-9007199254740990n % -9007199254740990n;
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
var b = v10;
FuzzerInjectionPoint(22);
typeof b === "symbol";
FuzzerInjectionPoint(23);
-1024n > -1024n;
FuzzerInjectionPoint(24);
function F39(a41, a42) {
FuzzerInjectionPoint(25);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
F39.length;
FuzzerInjectionPoint(28);
const v44 = new F39(1e-15, 127n);
FuzzerInjectionPoint(29);
try { v44.constructor(v44, -1938273451n); } catch (e) {}
FuzzerInjectionPoint(30);
v44.trimEnd = -1938273451n;
FuzzerInjectionPoint(31);
const v46 = new F39(4.0, -4294967295n);
FuzzerInjectionPoint(32);
const v47 = v46?.constructor;
FuzzerInjectionPoint(33);
try { v47(F39, 4.0); } catch (e) {}
FuzzerInjectionPoint(34);
const v49 = /gpy7QS?/udgiy;
FuzzerInjectionPoint(35);
const v50 = [5.0,1.086302118340775e+308,-4.0,1000000000.0,NaN,-8.028061503276937e+307];
FuzzerInjectionPoint(36);
try {
FuzzerInjectionPoint(37);
    v44.trimEnd(v44, v50, v49);
FuzzerInjectionPoint(38);
} catch(e52) {
FuzzerInjectionPoint(39);
}