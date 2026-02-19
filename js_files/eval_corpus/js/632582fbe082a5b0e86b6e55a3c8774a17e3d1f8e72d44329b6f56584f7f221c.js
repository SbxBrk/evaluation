
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.709460859471398e+308,1.211206428429349e+308,885.3255718642954,-1.0,-1.2186508493840346e+308,2.0,102.08622134760503,-884.2710109762181,-1000.0,4.0];

const v3 = constructor().Intl;

const v4 = v3.PluralRules;

try { v4.supportedLocalesOf(v0); } catch (e) {}

const v10 = this.WebAssembly.instantiate();

const v25 = {

    toString(a12, a13, a14, a15) {

        function f16(a17, a18, a19, a20) {

            const v21 = { ...this, maxByteLength: 3853 };

            v21.testRunner.quit(a19, v3, a14, v21, a20);

            return v10;

        }

        f16();

        return a14;

    },

};

v25.toString(v25, v4);