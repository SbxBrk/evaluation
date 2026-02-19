
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4096,-1906150050,-17073,-22051,2147483648,3,19762];
FuzzerInjectionPoint(2);
const v1 = [-39424,4294967297,-9007199254740991,-11,-21481];
FuzzerInjectionPoint(3);
const v2 = [1073741824,-536870912];
FuzzerInjectionPoint(4);
const v3 = [v2,v1,v2,v2];
FuzzerInjectionPoint(5);
([v3,v1,[v0,v2],v0])[3];
FuzzerInjectionPoint(6);
8 * 8;
FuzzerInjectionPoint(7);
129 / 129;
FuzzerInjectionPoint(8);
const v12 = new Float32Array(129);
FuzzerInjectionPoint(9);
try { new Uint32Array(v3, v3, v3); } catch (e) {}
FuzzerInjectionPoint(10);
new Uint32Array(4096);
FuzzerInjectionPoint(11);
let v17 = 128;
FuzzerInjectionPoint(12);
v17--;
FuzzerInjectionPoint(13);
const v20 = new Float64Array(v17);
FuzzerInjectionPoint(14);
const v21 = v20?.findLastIndex;
FuzzerInjectionPoint(15);
try { v21(v12); } catch (e) {}
FuzzerInjectionPoint(16);
function F23() {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v25 = new F23();
FuzzerInjectionPoint(20);
const v26 = new F23();
FuzzerInjectionPoint(21);
new F23();
FuzzerInjectionPoint(22);
11 - 11;
FuzzerInjectionPoint(23);
-10000;
FuzzerInjectionPoint(24);
378138425 >>> 378138425;
FuzzerInjectionPoint(25);
const v36 = [11,F23];
FuzzerInjectionPoint(26);
v36[1];
FuzzerInjectionPoint(27);
const v39 = [v26,v25,[-4294967296,-4294967296],v26];
FuzzerInjectionPoint(28);
delete v36[10];
FuzzerInjectionPoint(29);
try {
FuzzerInjectionPoint(30);
const t0 = 0.060497403807598715;
FuzzerInjectionPoint(31);
t0(v39);
FuzzerInjectionPoint(32);
} catch (e) {}
FuzzerInjectionPoint(33);