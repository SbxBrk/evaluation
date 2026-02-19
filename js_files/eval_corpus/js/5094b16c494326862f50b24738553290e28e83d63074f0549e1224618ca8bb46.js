
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(127);

3 !== 3;

const v7 = new Float32Array(693);
FuzzerInjectionPoint(4);
[127];

([[1073741823,4294967297,-1837239968,30512,-2009818497,-15,268435441,16853,1935601407]]).concat("string");

const v13 = [693];

try { v13.slice(693, v2); } catch (e) {}

const v17 = [25981,4294967295,6,-7711,-2147483649,4];

try { v17.reduceRight(v7); } catch (e) {}

const v19 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];

let v20 = [-829559078,10,7,1073741824,3,10038,3,-1333253819];
FuzzerInjectionPoint(12);
const v21 = [16,-15,268435441,-10,0];

try { v21.keys(); } catch (e) {}

function F23(a25, a26) {

    if (!new.target) { throw 'must be called with new'; }

    const v27 = this?.constructor;

    try { new v27(a26, F23); } catch (e) {}

    this.c = a26;

    this.e = v20;

}

new F23(v19, 4);

let v30 = new F23(v17, -4294967297);

({"length":v20,...v30} = v21);

class C31 extends F23 {

    7;

}

C31.length = C31;
FuzzerInjectionPoint(28);
new C31();
FuzzerInjectionPoint(29);
const v33 = new C31();

v33[7];

new C31();