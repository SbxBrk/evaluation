
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;

const t1 = v2.DurationFormat;

new t1();

const v5 = v2.DisplayNames;

try { new v5(); } catch (e) {}

for (let i9 = 0, i10 = 10; i10; i10--) {

}

const v19 = Array.fromAsync().constructor.reject();

try { v19.then(); } catch (e) {}

const v35 = {

    toString(a22, a23, a24, a25) {

        function f26(a27, a28, a29, a30) {

            return ({ ...this }).testRunner.quit();

        }

        f26();

        return a22;

    },

};

v35.toString();

const v37 = {};