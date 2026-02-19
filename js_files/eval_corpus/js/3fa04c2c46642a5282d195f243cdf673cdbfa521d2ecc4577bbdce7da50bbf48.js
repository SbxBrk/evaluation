
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array(3);
FuzzerInjectionPoint(2);
const v5 = new Float32Array(127);
FuzzerInjectionPoint(3);
v5[49];
FuzzerInjectionPoint(4);
4096 * 4096;
FuzzerInjectionPoint(5);
const v10 = new BigInt64Array(4096);
FuzzerInjectionPoint(6);
[11,2147483649,1170891923,8,1543237440,683,-39689,-1201601285];
FuzzerInjectionPoint(7);
[-2,16,262190721,-4096];
FuzzerInjectionPoint(8);
const v13 = [268435440,1073741824,16];
FuzzerInjectionPoint(9);
new Int8Array(16);
FuzzerInjectionPoint(10);
new BigInt64Array(1324);
FuzzerInjectionPoint(11);
Float64Array.name;
FuzzerInjectionPoint(12);
new Float64Array(2);
FuzzerInjectionPoint(13);
-(-9007199254740991n);
FuzzerInjectionPoint(14);
const v27 = [-5.821274729682296e+307,-1000000000.0,-1000.0,-1000000.0,2.220446049250313e-16,-Infinity,1e-15,288.14106161941186,-6.754939118987451];
FuzzerInjectionPoint(15);
try { v27.toReversed(); } catch (e) {}
FuzzerInjectionPoint(16);
v27[1] = v27;
FuzzerInjectionPoint(17);
const v30 = new Date();
FuzzerInjectionPoint(18);
const v31 = v30?.setFullYear;
FuzzerInjectionPoint(19);
try { new v31(v30, v10, v10); } catch (e) {}
FuzzerInjectionPoint(20);
v30.setFullYear();
FuzzerInjectionPoint(21);
try { ("minor").toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(22);
[-812.9303638267849,1.0,7.989092935093957e+307,0.29260865394460944,-50220.48381270631,3.0,608077.8737280802,158.20450778304985,1.7976931348623157e+308,412.5018681611525];
FuzzerInjectionPoint(23);
const v38 = [1.7976931348623157e+308,9.488988684526294,5.537810966329244e+307,368844.90314120543,-731588.0178214503,-2.2250738585072014e-308,1000000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(24);
v38[6] = v38;
FuzzerInjectionPoint(25);
Uint8Array.d = Uint8Array;
FuzzerInjectionPoint(26);
2417 << 2417;
FuzzerInjectionPoint(27);
Symbol.for();
FuzzerInjectionPoint(28);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(29);
const v52 = [];
FuzzerInjectionPoint(30);
try { v52.lastIndexOf(v13); } catch (e) {}
FuzzerInjectionPoint(31);
let v54;
FuzzerInjectionPoint(32);
try { v54 = v52.concat(); } catch (e) {}
FuzzerInjectionPoint(33);
let v55;
FuzzerInjectionPoint(34);
try { v55 = v54.keys(); } catch (e) {}
FuzzerInjectionPoint(35);
try { v55.reduce(Symbol); } catch (e) {}
FuzzerInjectionPoint(36);
const v57 = v54.includes();
FuzzerInjectionPoint(37);
v57 || v57;
FuzzerInjectionPoint(38);
!v57;
FuzzerInjectionPoint(39);
[];
FuzzerInjectionPoint(40);
function f64(a65, a66, a67, a68) {
FuzzerInjectionPoint(41);
    a66 ?? a66;
FuzzerInjectionPoint(42);
    a67 ?? a67;
FuzzerInjectionPoint(43);
    return a68;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v71 = f64(2455);
FuzzerInjectionPoint(46);
v71 ?? v71;
FuzzerInjectionPoint(47);
function f73() {
FuzzerInjectionPoint(48);
    let v74 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(49);
    for (let v75 = 0; v75 < 5; v75++) {
FuzzerInjectionPoint(50);
        const v76 = v75 | v75;
FuzzerInjectionPoint(51);
        v76 - v76;
FuzzerInjectionPoint(52);
        -(v75++);
FuzzerInjectionPoint(53);
        v75 & v75;
FuzzerInjectionPoint(54);
        v74--;
FuzzerInjectionPoint(55);
        const v82 = v74 != v74;
FuzzerInjectionPoint(56);
        v82 && v82;
FuzzerInjectionPoint(57);
        const v84 = v82 || v82;
FuzzerInjectionPoint(58);
        v84 || v84;
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    -4294967295 * -4294967295;
FuzzerInjectionPoint(61);
    undefined ?? undefined;
FuzzerInjectionPoint(62);
    function f91(a92, a93, a94) {
FuzzerInjectionPoint(63);
    }
FuzzerInjectionPoint(64);
    f91.arguments = f91;
FuzzerInjectionPoint(65);
    undefined ?? undefined;
FuzzerInjectionPoint(66);
    return f73;
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
const v96 = f73();
FuzzerInjectionPoint(69);
v96.caller = v96;
FuzzerInjectionPoint(70);
const v97 = f73();
FuzzerInjectionPoint(71);
try { v97(); } catch (e) {}
FuzzerInjectionPoint(72);
%OptimizeMaglevOnNextCall(f73);
FuzzerInjectionPoint(73);
function f99() {
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
Object.defineProperty(f73, "constructor", { enumerable: true, get: f99 });
FuzzerInjectionPoint(76);
f73();
FuzzerInjectionPoint(77);